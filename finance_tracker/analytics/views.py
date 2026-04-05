from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated

from .services import (
    get_summary,
    get_category_breakdown,
    get_monthly_summary
)

class SummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = get_summary(request.user)
        return Response(data)

class CategoryBreakdownView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = get_category_breakdown(request.user)
        return Response(data)

class MonthlySummaryView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):
        data = get_monthly_summary(request.user)
        return Response(data)

from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework.permissions import IsAuthenticated
from transactions.models import Transaction
from transactions.serializers import TransactionSerializer


class RecentActivityView(APIView):
    permission_classes = [IsAuthenticated]

    def get(self, request):

        limit = int(request.query_params.get('limit', 5))
        transactions = Transaction.objects.filter(
            user=request.user
        ).order_by('-created_at')[:limit]

        serializer = TransactionSerializer(transactions, many=True)

        return Response(serializer.data)