from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin
from .models import Department, DepartmentTranslation


class DepartmentTranslationInline(admin.StackedInline):
    model = DepartmentTranslation
    extra = 1
    max_num = 3


@admin.register(Department)
class DepartmentAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("slug", "director_name", "director_bio_authorized", "display_order", "is_active")
    list_filter = ("is_active", "director_bio_authorized")
    search_fields = ("slug", "translations__name", "director_name")
    inlines = [DepartmentTranslationInline]
