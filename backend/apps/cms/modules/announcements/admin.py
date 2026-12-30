from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin, make_workflow_actions
from .models import Announcement, AnnouncementTranslation


class AnnouncementTranslationInline(admin.StackedInline):
    model = AnnouncementTranslation
    extra = 1
    max_num = 3


@admin.register(Announcement)
class AnnouncementAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("slug", "category", "priority", "is_event", "event_date", "status", "published_at", "expires_at")
    list_filter = ("status", "priority", "is_event", "category")
    search_fields = ("slug", "event_location", "translations__title", "translations__description")
    inlines = [AnnouncementTranslationInline]
    actions = make_workflow_actions()
