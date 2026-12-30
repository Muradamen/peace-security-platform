from django.db.models import Q
from django.utils import timezone
from rest_framework import serializers, viewsets
from rest_framework.permissions import AllowAny

from apps.accounts.permissions import (
    COMM_MANAGEMENT_ROLES,
    CanManageCommunications,
    CanPublishContent,
    user_has_any_role,
)
from apps.cms.modules.core.mixins import PublishableWorkflowViewSetMixin, WorkflowStatusSerializerMixin
from apps.cms.modules.core.models import WorkflowStatusChoices
from .models import Announcement, AnnouncementTranslation


class AnnouncementTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = AnnouncementTranslation
        fields = ["language", "title", "description", "seo_title", "seo_description"]


class AnnouncementSerializer(WorkflowStatusSerializerMixin, serializers.ModelSerializer):
    translation = serializers.SerializerMethodField()

    class Meta:
        model = Announcement
        fields = [
            "id",
            "slug",
            "category",
            "priority",
            "attachment",
            "is_event",
            "event_date",
            "event_location",
            "status",
            "published_at",
            "expires_at",
            "translation",
            "created_at",
        ]

    def get_translation(self, obj: Announcement):
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        trans = obj.get_translation(lang)
        if not trans:
            return None
        data = AnnouncementTranslationSerializer(trans).data
        data["is_fallback"] = trans.language != lang
        data["requested_language"] = lang
        return data


class AnnouncementViewSet(PublishableWorkflowViewSetMixin, viewsets.ModelViewSet):
    serializer_class = AnnouncementSerializer
    lookup_field = "slug"
    filterset_fields = ["category", "priority", "status", "is_event"]
    search_fields = ["slug", "category", "event_location", "translations__title", "translations__description"]
    audit_prefix = "announcement"

    def get_queryset(self):
        qs = Announcement.objects.prefetch_related("translations")
        user = self.request.user
        if (
            self.action in {"update", "partial_update", "destroy", "publish", "archive", "submit_for_review"}
            and user.is_authenticated
            and user.is_active
        ):
            return qs
        if user_has_any_role(user, COMM_MANAGEMENT_ROLES) and self.request.query_params.get("include_drafts") == "1":
            return qs
        now = timezone.now()
        return (
            qs.filter(status=WorkflowStatusChoices.PUBLISHED)
            .filter(Q(scheduled_publish_at__isnull=True) | Q(scheduled_publish_at__lte=now))
            .filter(Q(expires_at__isnull=True) | Q(expires_at__gt=now))
        )

    def get_permissions(self):
        if self.action in {"list", "retrieve"}:
            return [AllowAny()]
        if self.action in {"publish", "archive"}:
            return [CanPublishContent()]
        return [CanManageCommunications()]
