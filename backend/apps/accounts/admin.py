from django.contrib import admin
from django.contrib.auth.admin import UserAdmin as BaseUserAdmin

from apps.cms.modules.audit.services import log_audit_event
from .models import User


@admin.register(User)
class UserAdmin(BaseUserAdmin):
    list_display = ("username", "email", "role", "department_name", "is_active", "is_staff", "last_login")
    list_filter = ("role", "is_active", "is_staff", "is_superuser")
    search_fields = ("username", "email", "first_name", "last_name", "department_name")
    fieldsets = BaseUserAdmin.fieldsets + (
        ("CMS Role & Institutional Profile", {
            "fields": ("role", "job_title", "department_name", "phone_number", "must_change_password"),
        }),
    )
    add_fieldsets = BaseUserAdmin.add_fieldsets + (
        ("CMS Role & Institutional Profile", {
            "fields": ("email", "role", "job_title", "department_name", "phone_number"),
        }),
    )

    def save_model(self, request, obj, form, change) -> None:
        prev_role = User.objects.filter(pk=obj.pk).values_list("role", flat=True).first() if change else None
        super().save_model(request, obj, form, change)
        action = "user_created" if not change else ("role_changed" if prev_role != obj.role else "user_updated")
        log_audit_event(
            user=request.user,
            action=action,
            object_type="accounts.User",
            object_id=str(obj.pk),
            object_repr=obj.username,
            details={"role": obj.role},
            request=request,
        )
