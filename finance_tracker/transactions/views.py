from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated, SAFE_METHODS, BasePermission
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.parsers import MultiPartParser, JSONParser
from django.http import HttpResponse
import csv

from .models import Transaction
from .serializers import TransactionSerializer


# 🔐 Custom Permission
class IsAdminOrReadOnly(BasePermission):
    def has_permission(self, request, view):
        if request.method in SAFE_METHODS:
            return True
        return request.user.role == "admin"


class TransactionViewSet(ModelViewSet):
    serializer_class = TransactionSerializer
    permission_classes = [IsAuthenticated, IsAdminOrReadOnly]
    parser_classes = [MultiPartParser, JSONParser]

    # ✅ SINGLE CLEAN QUERYSET
    def get_queryset(self):
        user = self.request.user
        queryset = Transaction.objects.filter(user=user)

        type_ = self.request.query_params.get("type")
        category = self.request.query_params.get("category")
        start_date = self.request.query_params.get("start_date")
        end_date = self.request.query_params.get("end_date")

        if type_:
            queryset = queryset.filter(type=type_)

        if category:
            queryset = queryset.filter(category__icontains=category)

        if start_date and end_date:
            queryset = queryset.filter(date__range=[start_date, end_date])

        return queryset.order_by("-date")

    # ✅ CREATE
    def perform_create(self, serializer):
        serializer.save(user=self.request.user)

    # ✅ UPDATE
    def perform_update(self, serializer):
        serializer.save(user=self.request.user)

    # ✅ IMPORT CSV
    @action(detail=False, methods=['post'], parser_classes=[MultiPartParser])
    def import_csv(self, request):
        file = request.FILES.get('file')

        if not file:
            return Response({"error": "No file uploaded"}, status=400)

        decoded = file.read().decode('utf-8').splitlines()
        reader = csv.DictReader(decoded)

        for row in reader:
            row = {k.lower(): v for k, v in row.items()}

            Transaction.objects.create(
                user=request.user,
                amount=row.get('amount'),
                type=row.get('type'),
                category=row.get('category'),
                date=row.get('date'),
            )

        return Response({"message": "CSV imported successfully"})

    # ✅ EXPORT CSV
    @action(detail=False, methods=['get'])
    def export_csv(self, request):
        transactions = self.get_queryset()

        response = HttpResponse(content_type='text/csv')
        response['Content-Disposition'] = 'attachment; filename="transactions.csv"'

        writer = csv.writer(response)
        writer.writerow(['amount', 'category', 'type', 'date'])

        for t in transactions:
            writer.writerow([t.amount, t.category, t.type, t.date])

        return response

    # ✅ EXPORT JSON
    @action(detail=False, methods=['get'])
    def export_json(self, request):
        transactions = self.get_queryset()
        return Response(list(transactions.values()))