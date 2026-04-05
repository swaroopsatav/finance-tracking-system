from .models import Transaction

import logging

logger = logging.getLogger(__name__)


def create_transaction(user, validated_data):
    try:
        return Transaction.objects.create(user=user, **validated_data)
    except Exception as e:
        logger.error(f"Transaction creation failed: {str(e)}")
        raise

def update_transaction(instance, validated_data):
    for attr, value in validated_data.items():
        setattr(instance, attr, value)

    instance.save()
    return instance

def delete_transaction(instance):
    instance.delete()
    return True


