from django.db.models import Q
from django.utils import timezone
from rest_framework import serializers, viewsets
from rest_framework.permissions import AllowAny

from apps.accounts.permissions import (
    NEWS_MANAGEMENT_ROLES,
    CanManageNews,
    CanPublishContent,
    user_has_any_role,
)
from apps.cms.modules.core.mixins import (
    AuditedModelViewSetMixin,
    PublishableWorkflowViewSetMixin,
    WorkflowStatusSerializerMixin,
)
from apps.cms.modules.core.models import WorkflowStatusChoices
from .models import (
    NewsArticle,
    NewsArticleTranslation,
    NewsAttachment,
    NewsCategory,
    NewsImage,
)


class NewsCategorySerializer(serializers.ModelSerializer):
    name = serializers.SerializerMethodField()

    class Meta:
        model = NewsCategory
        fields = ["id", "slug", "name", "name_en", "name_om", "name_am"]

    def get_name(self, obj: NewsCategory) -> str:
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        return obj.get_name(lang)


class NewsImageSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsImage
        fields = ["id", "image", "caption", "alt_text", "display_order"]


class NewsAttachmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsAttachment
        fields = ["id", "title", "file"]


class NewsArticleTranslationSerializer(serializers.ModelSerializer):
    class Meta:
        model = NewsArticleTranslation
        fields = ["language", "title", "excerpt", "body", "seo_title", "seo_description"]


class NewsArticleSerializer(WorkflowStatusSerializerMixin, serializers.ModelSerializer):
    category = NewsCategorySerializer(read_only=True)
    category_id = serializers.PrimaryKeyRelatedField(
        queryset=NewsCategory.objects.all(), source="category", write_only=True
    )
    tags = serializers.SlugRelatedField(many=True, read_only=True, slug_field="name")
    translation = serializers.SerializerMethodField()
    gallery_images = NewsImageSerializer(many=True, read_only=True)
    attachments = NewsAttachmentSerializer(many=True, read_only=True)
    related_slugs = serializers.SerializerMethodField()

    class Meta:
        model = NewsArticle
        fields = [
            "id",
            "slug",
            "category",
            "category_id",
            "tags",
            "featured_image",
            "featured_image_alt",
            "is_featured",
            "status",
            "published_at",
            "translation",
            "gallery_images",
            "attachments",
            "related_slugs",
            "created_at",
            "updated_at",
        ]

    def get_translation(self, obj: NewsArticle):
        req = self.context.get("request")
        lang = req.query_params.get("lang", "en") if req else "en"
        trans = obj.get_translation(lang)
        if not trans:
            return None
        data = NewsArticleTranslationSerializer(trans).data
        data["is_fallback"] = trans.language != lang
        data["requested_language"] = lang
        return data

    def get_related_slugs(self, obj: NewsArticle):
        return list(
            obj.related_articles.filter(status=WorkflowStatusChoices.PUBLISHED).values_list("slug", flat=True)[:3]
        )


class NewsCategoryViewSet(AuditedModelViewSetMixin, viewsets.ModelViewSet):
    queryset = NewsCategory.objects.all()
    serializer_class = NewsCategorySerializer
    lookup_field = "slug"
    audit_prefix = "news_category"

    def get_permissions(self):
        if self.action in {"list", "retrieve"}:
            return [AllowAny()]
        return [CanManageNews()]


class NewsArticleViewSet(PublishableWorkflowViewSetMixin, viewsets.ModelViewSet):
    serializer_class = NewsArticleSerializer
    lookup_field = "slug"
    filterset_fields = ["category__slug", "is_featured", "status"]
    search_fields = ["slug", "translations__title", "translations__excerpt", "translations__body", "tags__name"]
    ordering_fields = ["published_at", "created_at"]
    audit_prefix = "news"

    def get_queryset(self):
        qs = NewsArticle.objects.select_related("category", "author").prefetch_related(
            "translations", "tags", "gallery_images", "attachments", "related_articles"
        )
        user = self.request.user
        if (
            self.action in {"update", "partial_update", "destroy", "publish", "archive", "submit_for_review"}
            and user.is_authenticated
            and user.is_active
        ):
            return qs
        if user_has_any_role(user, NEWS_MANAGEMENT_ROLES) and self.request.query_params.get("include_drafts") == "1":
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
        return [CanManageNews()]
