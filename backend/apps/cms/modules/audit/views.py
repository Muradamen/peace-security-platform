from rest_framework import serializers, viewsets

from apps.accounts.permissions import IsSuperAdmin
from .models import AuditLog


class AuditLogSerializer(serializers.ModelSerializer):
    class Meta:
        model = AuditLog
        fields = [
            "id",
            "username_snapshot",
            "action",
            "object_type",
            "object_id",
            "object_repr",
            "ip_address",
            "details",
            "created_at",
        ]


class AuditLogViewSet(viewsets.ReadOnlyModelViewSet):
    queryset = AuditLog.objects.all()
    serializer_class = AuditLogSerializer
    permission_classes = [IsSuperAdmin]
    filterset_fields = ["action", "object_type", "username_snapshot"]
    search_fields = ["username_snapshot", "object_repr", "action", "ip_address"]
