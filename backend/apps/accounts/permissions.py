from rest_framework.permissions import BasePermission


class InCategory(BasePermission):
    def has_permission(self, request, view):
        return request.user.is_authenticated and request.user.category == view.category


class CanProvision(InCategory):
    def has_permission(self, request, view):
        return super().has_permission(request, view) and request.user.has_perm("accounts.add_user")
