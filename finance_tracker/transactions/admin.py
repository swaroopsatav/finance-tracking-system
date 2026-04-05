from django.contrib import admin
from django.db.models import Sum
from transactions.models import Transaction


@admin.register(Transaction)
class TransactionAdmin(admin.ModelAdmin):
    list_display = ('user', 'amount', 'type', 'category', 'date')
    list_filter = ('type', 'category', 'date')
    search_fields = ('category', 'notes')
    ordering = ('-date',)

    list_display_links = ('user', 'amount')

    readonly_fields = ('user', 'created_at')

    def changelist_view(self, request, extra_context=None):
        response = super().changelist_view(request, extra_context)

        try:
            queryset = response.context_data['cl'].queryset

            total_income = queryset.filter(type='income').aggregate(total=Sum('amount'))['total'] or 0
            total_expense = queryset.filter(type='expense').aggregate(total=Sum('amount'))['total'] or 0

            category_data = queryset.values('category').annotate(total=Sum('amount'))

            response.context_data['summary'] = {
                'total_income': total_income,
                'total_expense': total_expense,
                'balance': total_income - total_expense,
                'category_data': category_data
            }

        except Exception:
            pass

        return response