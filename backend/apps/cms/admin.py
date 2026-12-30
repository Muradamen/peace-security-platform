from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin
from .models import (
    BureauStatistic,
    BureauStatisticTranslation,
    HeroSlide,
    HeroSlideTranslation,
    PartnerOrganization,
    PartnerOrganizationTranslation,
)


class HeroSlideTranslationInline(admin.StackedInline):
    model = HeroSlideTranslation
    extra = 1
    max_num = 3


@admin.register(HeroSlide)
class HeroSlideAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("slug", "display_order", "is_active", "start_date", "end_date", "updated_at")
    list_filter = ("is_active", "start_date", "end_date")
    search_fields = ("slug", "translations__title", "translations__subtitle")
    inlines = [HeroSlideTranslationInline]


class BureauStatisticTranslationInline(admin.StackedInline):
    model = BureauStatisticTranslation
    extra = 1
    max_num = 3


@admin.register(BureauStatistic)
class BureauStatisticAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("slug", "value", "source_reference", "is_verified", "is_active", "display_order")
    list_filter = ("is_verified", "is_active")
    inlines = [BureauStatisticTranslationInline]


class PartnerOrganizationTranslationInline(admin.StackedInline):
    model = PartnerOrganizationTranslation
    extra = 1
    max_num = 3


@admin.register(PartnerOrganization)
class PartnerOrganizationAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("slug", "partner_type", "is_verified", "is_active", "display_order")
    list_filter = ("partner_type", "is_verified", "is_active")
    search_fields = ("slug", "translations__name")
    inlines = [PartnerOrganizationTranslationInline]
