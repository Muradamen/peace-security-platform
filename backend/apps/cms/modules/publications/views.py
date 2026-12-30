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
from .models import Publication, PublicationAccessChoices, PublicationTranslation


class PublicationTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = PublicationTranslation
        fields = ["language", "title", "description", "seo_title", "seo_description"]


class PublicationSerializer(WorkflowStatusSerializerMixin, serializers.ModelSerializer):
    category_display = serializers.CharField(source="get_category_display", read_only=True)
    translation = serializers.SerializerMethodField()

    class Meta:
        model = Publication
        fields = [
            "id",
            "slug",
            "category",
            "category_display",
            "document_file",
            "access_status",
            "file_size_bytes",
            "status",
            "published_at",
            "translation",
            "created_at",
        ]

    def get_translation(self, obj: Publication):
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        trans = obj.get_translation(lang)
        if not trans:
            return None
        data = PublicationTranslationSerializer(trans).data
        data["is_fallback"] = trans.language != lang
        data["requested_language"] = lang
        return data


class PublicationViewSet(PublishableWorkflowViewSetMixin, viewsets.ModelViewSet):
    serializer_class = PublicationSerializer
    lookup_field = "slug"
    filterset_fields = ["category", "access_status", "status"]
    search_fields = ["slug", "category", "translations__title", "translations__description"]
    audit_prefix = "publication"

    def get_queryset(self):
        qs = Publication.objects.prefetch_related("translations")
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
            qs.filter(
                status=WorkflowStatusChoices.PUBLISHED,
                access_status=PublicationAccessChoices.PUBLIC,
            )
            .filter(Q(scheduled_publish_at__isnull=True) | Q(scheduled_publish_at__lte=now))
        )

    def get_permissions(self):
        if self.action in {"list", "retrieve"}:
            return [AllowAny()]
        if self.action in {"publish", "archive"}:
            return [CanPublishContent()]
        return [CanManageCommunications()]
