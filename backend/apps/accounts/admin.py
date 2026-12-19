from django.contrib import admin
from django.contrib.auth.admin import UserAdmin

from .models import User


@admin.register(User)
class AccountAdmin(UserAdmin):
    fieldsets = UserAdmin.fieldsets + (("Portal", {"fields": ("category",)}),)
    add_fieldsets = UserAdmin.add_fieldsets + (("Portal", {"fields": ("email", "category")}),)
    list_display = ("username", "email", "category", "is_active")

    def has_module_permission(self, request):
        return request.user.is_superuser and request.user.category == User.Category.ADMIN

    def has_view_permission(self, request, obj=None):
        return self.has_module_permission(request)

    has_change_permission = has_delete_permission = has_view_permission
    has_add_permission = has_module_permission
