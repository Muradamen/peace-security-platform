from django.db import models

from apps.cms.modules.core.models import LanguageChoices, PublishableWorkflowModel, TimeStampedModel
from apps.cms.modules.core.validators import optimize_uploaded_image, validate_image_file


class GalleryAlbum(PublishableWorkflowModel):
    slug = models.SlugField(max_length=160, unique=True)
    category = models.CharField(max_length=120, default="Events")
    event_date = models.DateField(null=True, blank=True, db_index=True)
    cover_image = models.ImageField(upload_to="gallery/covers/%Y/%m/", blank=True, null=True, validators=[validate_image_file])

    class Meta:
        app_label = "cms"
        db_table = "gallery_galleryalbum"
        verbose_name = "Gallery Album"
        verbose_name_plural = "Gallery Albums"
        ordering = ["-event_date", "-created_at"]

    def __str__(self) -> str:
        trans = self.translations.first()
        return trans.title if trans else self.slug

    def save(self, *args, **kwargs):
        if self.cover_image and not getattr(self.cover_image, "_optimized", False):
            self.cover_image = optimize_uploaded_image(self.cover_image)
            self.cover_image._optimized = True
        super().save(*args, **kwargs)

    def get_translation(self, lang: str = "en"):
        return (
            self.translations.filter(language=lang).first()
            or self.translations.filter(language="en").first()
            or self.translations.first()
        )


class GalleryAlbumTranslation(TimeStampedModel):
    album = models.ForeignKey(GalleryAlbum, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)

    class Meta:
        app_label = "cms"
        db_table = "gallery_galleryalbumtranslation"
        constraints = [
            models.UniqueConstraint(fields=["album", "language"], name="unique_gallery_album_language"),
        ]

    def __str__(self) -> str:
        return f"{self.title} [{self.language}]"


class GalleryPhoto(TimeStampedModel):
    album = models.ForeignKey(GalleryAlbum, on_delete=models.CASCADE, related_name="photos")
    image = models.ImageField(upload_to="gallery/photos/%Y/%m/", validators=[validate_image_file])
    caption_en = models.CharField(max_length=255, blank=True)
    caption_om = models.CharField(max_length=255, blank=True)
    caption_am = models.CharField(max_length=255, blank=True)
    alt_text = models.CharField(max_length=255, blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        app_label = "cms"
        db_table = "gallery_galleryphoto"
        ordering = ["display_order", "id"]

    def save(self, *args, **kwargs):
        if self.image and not getattr(self.image, "_optimized", False):
            self.image = optimize_uploaded_image(self.image)
            self.image._optimized = True
        super().save(*args, **kwargs)
