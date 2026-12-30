from rest_framework import serializers, viewsets
from rest_framework.permissions import AllowAny, IsAuthenticated

from apps.accounts.permissions import (
    MEDIA_MANAGEMENT_ROLES,
    CanManageCommunications,
    CanManageNews,
    user_has_any_role,
)
from apps.cms.modules.audit.services import log_audit_event
from apps.cms.modules.core.mixins import AuditedModelViewSetMixin
from .models import MediaAsset, MediaCategory


class MediaCategorySerializer(serializers.ModelSerializer):
    class Meta:
        model = MediaCategory
        fields = ["id", "name", "slug", "description"]


class MediaAssetSerializer(serializers.ModelSerializer):
    category_name = serializers.CharField(source="category.name", read_only=True)

    class Meta:
        model = MediaAsset
        fields = [
            "id",
            "title",
            "description",
            "alt_text",
            "media_type",
            "category",
            "category_name",
            "image_file",
            "document_file",
            "file_size_bytes",
            "is_public",
            "created_at",
        ]
        read_only_fields = ["file_size_bytes", "created_at"]


class MediaAssetViewSet(AuditedModelViewSetMixin, viewsets.ModelViewSet):
    serializer_class = MediaAssetSerializer
    filterset_fields = ["media_type", "category", "is_public"]
    search_fields = ["title", "description", "alt_text"]
    audit_prefix = "media"

    def get_queryset(self):
        qs = MediaAsset.objects.select_related("category")
        if user_has_any_role(self.request.user, MEDIA_MANAGEMENT_ROLES):
            return qs
        return qs.filter(is_public=True)

    def get_permissions(self):
        if self.action in {"list", "retrieve"}:
            return [AllowAny()]
        return [IsAuthenticated(), (CanManageNews | CanManageCommunications)()]

    def perform_create(self, serializer):
        obj = serializer.save(uploaded_by=self.request.user)
        log_audit_event(
            user=self.request.user,
            action="media_uploaded",
            object_type="media.MediaAsset",
            object_id=str(obj.pk),
            object_repr=obj.title,
            request=self.request,
        )
