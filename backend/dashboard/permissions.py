from rest_framework.permissions import BasePermission


class IsStaffUser(BasePermission):
    message = 'You do not have permission to access the admin dashboard.'

    def has_permission(self, request, view):
        user = request.user
        return bool(user and user.is_authenticated and user.is_staff)

