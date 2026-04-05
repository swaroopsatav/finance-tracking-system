import django_filters
from .models import Transaction


class TransactionFilter(django_filters.FilterSet):

    type = django_filters.CharFilter(field_name='type', lookup_expr='iexact')
    category = django_filters.CharFilter(field_name='category', lookup_expr='icontains')

    date = django_filters.DateFilter(field_name='date')  # exact date

    start_date = django_filters.DateFilter(field_name='date', lookup_expr='gte')
    end_date = django_filters.DateFilter(field_name='date', lookup_expr='lte')

    class Meta:
        model = Transaction
        fields = ['type', 'category', 'date']