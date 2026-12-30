from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin
from .models import MediaAsset, MediaCategory


@admin.register(MediaCategory)
class MediaCategoryAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("name", "slug", "created_at")
    prepopulated_fields = {"slug": ("name",)}


@admin.register(MediaAsset)
class MediaAssetAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("title", "media_type", "category", "file_size_bytes", "is_public", "created_at")
    list_filter = ("media_type", "is_public", "category")
    search_fields = ("title", "description", "alt_text")
    readonly_fields = ("file_size_bytes", "uploaded_by")

    def save_model(self, request, obj, form, change) -> None:
        if not obj.uploaded_by_id:
            obj.uploaded_by = request.user
        super().save_model(request, obj, form, change)
