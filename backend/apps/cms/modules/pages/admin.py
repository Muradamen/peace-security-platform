from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin, make_workflow_actions
from .models import Page, PageTranslation


class PageTranslationInline(admin.StackedInline):
    model = PageTranslation
    extra = 1
    max_num = 3


@admin.register(Page)
class PageAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("slug", "page_key", "status", "published_at", "display_order", "updated_at")
    list_filter = ("status", "page_key", "show_in_navigation")
    search_fields = ("slug", "translations__title", "translations__description")
    prepopulated_fields = {"slug": ("page_key",)}
    inlines = [PageTranslationInline]
    actions = make_workflow_actions()
