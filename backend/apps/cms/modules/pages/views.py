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
from .models import Page, PageTranslation


class PageTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = PageTranslation
        fields = ["language", "title", "subtitle", "description", "content", "sections_json", "seo_title", "seo_description"]


class PageSerializer(WorkflowStatusSerializerMixin, serializers.ModelSerializer):
    translation = serializers.SerializerMethodField()
    available_languages = serializers.SerializerMethodField()

    class Meta:
        model = Page
        fields = [
            "id",
            "page_key",
            "slug",
            "featured_image",
            "status",
            "published_at",
            "display_order",
            "translation",
            "available_languages",
            "updated_at",
        ]

    def get_translation(self, obj: Page):
        request = self.context.get("request")
        lang = request.query_params.get("lang", "en") if request else "en"
        trans = obj.get_translation(lang)
        if not trans:
            return None
        data = PageTranslationSerializer(trans).data
        data["is_fallback"] = trans.language != lang
        data["requested_language"] = lang
        return data

    def get_available_languages(self, obj: Page):
        return list(obj.translations.values_list("language", flat=True))


class PageViewSet(PublishableWorkflowViewSetMixin, viewsets.ModelViewSet):
    serializer_class = PageSerializer
    lookup_field = "slug"
    filterset_fields = ["page_key", "status"]
    search_fields = ["slug", "translations__title", "translations__description", "translations__content"]
    audit_prefix = "page"

    def get_queryset(self):
        qs = Page.objects.prefetch_related("translations")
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
