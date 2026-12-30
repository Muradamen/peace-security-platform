from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin
from .models import InstitutionalService, InstitutionalServiceTranslation


class InstitutionalServiceTranslationInline(admin.StackedInline):
    model = InstitutionalServiceTranslation
    extra = 1
    max_num = 3


@admin.register(InstitutionalService)
class InstitutionalServiceAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("slug", "service_kind", "icon_name", "display_order", "is_active")
    list_filter = ("service_kind", "is_active")
    inlines = [InstitutionalServiceTranslationInline]
