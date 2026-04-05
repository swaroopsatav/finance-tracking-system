from rest_framework.views import exception_handler
from rest_framework.response import Response


def custom_exception_handler(exc, context):
    response = exception_handler(exc, context)

    if response is not None:
        return Response({
            "error": True,
            "message": response.data,
            "status": response.status_code
        }, status=response.status_code)

    return Response({
        "error": True,
        "message": "Something went wrong",
        "status": 500
    }, status=500)