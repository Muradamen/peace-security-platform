from django.contrib import admin

from .mixins import AuditedAdminMixin
from .models import SiteSetting


@admin.register(SiteSetting)
class SiteSettingAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = (
        "bureau_name_en",
        "bureau_name_am",
        "show_motto_in_hero",
        "use_extended_name_om",
        "default_language",
        "updated_at",
    )
    fieldsets = (
        (
            "Official Institutional Names",
            {
                "fields": (
                    "bureau_name_en",
                    "bureau_name_om",
                    "extended_name_om",
                    "use_extended_name_om",
                    "bureau_name_am",
                    "short_name_en",
                    "short_name_om",
                    "short_name_am",
                )
            },
        ),
        (
            "Official Peace Motto (EN / OM / AM)",
            {
                "fields": (
                    "motto_en",
                    "motto_om",
                    "motto_am",
                    "show_motto_in_hero",
                    "show_trilingual_motto_in_footer",
                )
            },
        ),
        (
            "Branding, Taglines & Footer Copyright",
            {
                "fields": (
                    "official_logo",
                    "tagline_en",
                    "tagline_om",
                    "tagline_am",
                    "footer_copyright_en",
                    "footer_copyright_om",
                    "footer_copyright_am",
                )
            },
        ),
        (
            "System Preferences",
            {
                "fields": ("default_language", "maintenance_mode"),
            },
        ),
    )

    def has_add_permission(self, request):
        if SiteSetting.objects.exists():
            return False
        return super().has_add_permission(request)
