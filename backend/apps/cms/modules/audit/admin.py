from django.contrib import admin

from .models import AuditLog


@admin.register(AuditLog)
class AuditLogAdmin(admin.ModelAdmin):
    list_display = ("created_at", "username_snapshot", "action", "object_type", "object_repr", "ip_address")
    list_filter = ("action", "object_type", "created_at")
    search_fields = ("username_snapshot", "object_repr", "object_id", "ip_address")
    readonly_fields = (
        "user",
        "username_snapshot",
        "action",
        "object_type",
        "object_id",
        "object_repr",
        "ip_address",
        "user_agent",
        "details",
        "created_at",
    )

    def has_add_permission(self, request) -> bool:
        return False

    def has_change_permission(self, request, obj=None) -> bool:
        return False

    def has_delete_permission(self, request, obj=None) -> bool:
        return False
