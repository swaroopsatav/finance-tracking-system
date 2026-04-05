from rest_framework.permissions import BasePermission, SAFE_METHODS

class TransactionPermission(BasePermission):
    def has_permission(self, request, view):
        # Read → all authenticated users
        if request.method in SAFE_METHODS:
            return True

        # Write → only admin
        return request.user.role == 'admin'


class IsAdmin(BasePermission):
    def has_permission(self, request, view):
        return request.user.role == "admin"


class IsAnalystOrAdmin(BasePermission):
    def has_permission(self, request, view):
        return request.user.role in ["admin", "analyst"]


class IsViewer(BasePermission):
    def has_permission(self, request, view):
        return request.user.role == "viewer"

