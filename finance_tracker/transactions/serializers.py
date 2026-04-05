from rest_framework import serializers
from decimal import Decimal
from datetime import date
from .models import Transaction
from .services import create_transaction, update_transaction

class TransactionSerializer(serializers.ModelSerializer):

    amount = serializers.DecimalField(
        max_digits=12,
        decimal_places=2,
        coerce_to_string=False
    )

    class Meta:
        model = Transaction
        fields = [
            'id',
            'amount',
            'type',
            'category',
            'date',
            'notes',
            'created_at'
        ]
        read_only_fields = ['id', 'created_at', 'user']


    def validate_amount(self, value):
        if value <= 0:
            raise serializers.ValidationError("Amount must be greater than 0")
        return value

    def validate_category(self, value):
        if not value.strip():
            raise serializers.ValidationError("Category cannot be empty")
        return value.strip()

    def validate_type(self, value):
        if value not in ['income', 'expense']:
            raise serializers.ValidationError("Type must be income or expense")
        return value

    def validate_date(self, value):
        if value > date.today():
            raise serializers.ValidationError("Date cannot be in the future")
        return value


    def validate(self, data):
        """
        Cross-field validation
        """

        # Example: optional business rule
        if data.get('type') == 'expense' and data.get('amount') > 100000:
            raise serializers.ValidationError({
                "amount": "Expense too large. Please verify."
            })

        return data

    def create(self, validated_data):
        return Transaction.objects.create(**validated_data)

    def update(self, instance, validated_data):
        validated_data.pop('user', None)

        for attr, value in validated_data.items():
            setattr(instance, attr, value)

        instance.save()
        return instance
