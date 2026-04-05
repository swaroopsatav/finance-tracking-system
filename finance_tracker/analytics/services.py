from django.db.models import Sum
from transactions.models import Transaction

def get_summary(user):
    income = Transaction.objects.filter(
        user=user, type='income'
    ).aggregate(total=Sum('amount'))['total'] or 0

    expense = Transaction.objects.filter(
        user=user, type='expense'
    ).aggregate(total=Sum('amount'))['total'] or 0

    return {
        "total_income": income,
        "total_expense": expense,
        "balance": income - expense
    }


# 📊 CATEGORY BREAKDOWN
def get_category_breakdown(user):
    return list(
        Transaction.objects.filter(user=user)
        .values('category')
        .annotate(total=Sum('amount'))
        .order_by('-total')
    )


# 📊 MONTHLY SUMMARY (INCOME + EXPENSE)
def get_monthly_summary(user):
    return list(
        Transaction.objects.filter(user=user)
        .values('date__year', 'date__month', 'type')
        .annotate(total=Sum('amount'))
        .order_by('date__year', 'date__month')
    )