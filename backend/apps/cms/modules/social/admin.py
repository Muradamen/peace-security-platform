from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin
from .models import SocialLink


@admin.register(SocialLink)
class SocialLinkAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("platform", "label", "url", "is_verified", "is_active", "display_order")
    list_filter = ("is_verified", "is_active", "platform")
