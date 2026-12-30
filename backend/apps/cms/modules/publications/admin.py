from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin, make_workflow_actions
from .models import Publication, PublicationTranslation


class PublicationTranslationInline(admin.StackedInline):
    model = PublicationTranslation
    extra = 1
    max_num = 3


@admin.register(Publication)
class PublicationAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("slug", "category", "access_status", "status", "file_size_bytes", "published_at")
    list_filter = ("category", "access_status", "status")
    search_fields = ("slug", "translations__title", "translations__description")
    readonly_fields = ("file_size_bytes",)
    inlines = [PublicationTranslationInline]
    actions = make_workflow_actions()
