from django.db.models import Q
from django.utils import timezone
from rest_framework import serializers, viewsets
from rest_framework.permissions import AllowAny

from apps.accounts.permissions import (
    GENERAL_CONTENT_ROLES,
    CanManageGeneralContent,
    CanPublishContent,
    user_has_any_role,
)
from apps.cms.modules.core.mixins import PublishableWorkflowViewSetMixin, WorkflowStatusSerializerMixin
from apps.cms.modules.core.models import WorkflowStatusChoices
from .models import GalleryAlbum, GalleryAlbumTranslation, GalleryPhoto


class GalleryPhotoSerializer(serializers.ModelSerializer):
    caption = serializers.SerializerMethodField()

    class Meta:
        model = GalleryPhoto
        fields = ["id", "image", "caption", "alt_text", "display_order"]

    def get_caption(self, obj: GalleryPhoto) -> str:
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        return getattr(obj, f"caption_{lang}", "") or obj.caption_en


class GalleryAlbumTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = GalleryAlbumTranslation
        fields = ["language", "title", "description"]


class GalleryAlbumSerializer(WorkflowStatusSerializerMixin, serializers.ModelSerializer):
    translation = serializers.SerializerMethodField()
    photos = GalleryPhotoSerializer(many=True, read_only=True)

    class Meta:
        model = GalleryAlbum
        fields = ["id", "slug", "category", "event_date", "cover_image", "status", "translation", "photos"]

    def get_translation(self, obj: GalleryAlbum):
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        trans = obj.get_translation(lang)
        return GalleryAlbumTranslationSerializer(trans).data if trans else None


class GalleryAlbumViewSet(PublishableWorkflowViewSetMixin, viewsets.ModelViewSet):
    serializer_class = GalleryAlbumSerializer
    lookup_field = "slug"
    filterset_fields = ["category", "status"]
    audit_prefix = "gallery_album"

    def get_queryset(self):
        qs = GalleryAlbum.objects.prefetch_related("translations", "photos")
        user = self.request.user
        if (
            self.action in {"update", "partial_update", "destroy", "publish", "archive", "submit_for_review"}
            and user.is_authenticated
            and user.is_active
        ):
            return qs
        if user_has_any_role(user, GENERAL_CONTENT_ROLES) and self.request.query_params.get("include_drafts") == "1":
            return qs
        now = timezone.now()
        return qs.filter(status=WorkflowStatusChoices.PUBLISHED).filter(
            Q(scheduled_publish_at__isnull=True) | Q(scheduled_publish_at__lte=now)
        )

    def get_permissions(self):
        if self.action in {"list", "retrieve"}:
            return [AllowAny()]
        if self.action in {"publish", "archive"}:
            return [CanPublishContent()]
        return [CanManageGeneralContent()]
