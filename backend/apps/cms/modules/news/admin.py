from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin, make_workflow_actions
from .models import (
    NewsArticle,
    NewsArticleTranslation,
    NewsAttachment,
    NewsCategory,
    NewsImage,
    NewsTag,
)


class NewsArticleTranslationInline(admin.StackedInline):
    model = NewsArticleTranslation
    extra = 1
    max_num = 3


class NewsImageInline(admin.TabularInline):
    model = NewsImage
    extra = 1


class NewsAttachmentInline(admin.TabularInline):
    model = NewsAttachment
    extra = 0


@admin.register(NewsCategory)
class NewsCategoryAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("name_en", "name_om", "name_am", "slug")
    prepopulated_fields = {"slug": ("name_en",)}
    search_fields = ("name_en", "name_om", "name_am")


@admin.register(NewsTag)
class NewsTagAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("name", "slug")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(NewsArticle)
class NewsArticleAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("slug", "category", "status", "is_featured", "author", "published_at")
    list_filter = ("status", "category", "is_featured", "published_at")
    search_fields = ("slug", "translations__title", "translations__excerpt", "translations__body")
    filter_horizontal = ("tags", "related_articles")
    inlines = [NewsArticleTranslationInline, NewsImageInline, NewsAttachmentInline]
    actions = make_workflow_actions()

    class Media:
        js = ("news/admin/news_article_slug.js",)
