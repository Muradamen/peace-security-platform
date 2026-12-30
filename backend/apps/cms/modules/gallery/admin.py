from django.contrib import admin

from apps.cms.modules.core.mixins import AuditedAdminMixin, make_workflow_actions
from .models import GalleryAlbum, GalleryAlbumTranslation, GalleryPhoto


class GalleryAlbumTranslationInline(admin.StackedInline):
    model = GalleryAlbumTranslation
    extra = 1
    max_num = 3


class GalleryPhotoInline(admin.TabularInline):
    model = GalleryPhoto
    extra = 1


@admin.register(GalleryAlbum)
class GalleryAlbumAdmin(AuditedAdminMixin, admin.ModelAdmin):
    list_display = ("slug", "category", "event_date", "status", "published_at")
    list_filter = ("status", "category", "event_date")
    search_fields = ("slug", "translations__title")
    inlines = [GalleryAlbumTranslationInline, GalleryPhotoInline]
    actions = make_workflow_actions()
