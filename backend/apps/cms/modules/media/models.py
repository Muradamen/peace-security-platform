from django.conf import settings
from django.db import models

from apps.cms.modules.core.models import TimeStampedModel
from apps.cms.modules.core.validators import optimize_uploaded_image, validate_document_file, validate_image_file


class MediaCategory(TimeStampedModel):
    name = models.CharField(max_length=120, unique=True)
    slug = models.SlugField(max_length=140, unique=True)
    description = models.TextField(blank=True)

    class Meta:
        app_label = "cms"
        db_table = "media_mediacategory"
        verbose_name = "Media Category"
        verbose_name_plural = "Media Categories"
        ordering = ["name"]

    def __str__(self) -> str:
        return self.name


class MediaTypeChoices(models.TextChoices):
    IMAGE = "image", "Image"
    DOCUMENT = "document", "Document"


class MediaAsset(TimeStampedModel):
    title = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    alt_text = models.CharField(max_length=255, blank=True)
    media_type = models.CharField(max_length=20, choices=MediaTypeChoices.choices, default=MediaTypeChoices.IMAGE, db_index=True)
    category = models.ForeignKey(MediaCategory, on_delete=models.SET_NULL, null=True, blank=True, related_name="assets")
    image_file = models.ImageField(upload_to="library/images/%Y/%m/", blank=True, null=True, validators=[validate_image_file])
    document_file = models.FileField(upload_to="library/documents/%Y/%m/", blank=True, null=True, validators=[validate_document_file])
    file_size_bytes = models.PositiveBigIntegerField(default=0, editable=False)
    uploaded_by = models.ForeignKey(settings.AUTH_USER_MODEL, on_delete=models.SET_NULL, null=True, blank=True, related_name="uploaded_media")
    is_public = models.BooleanField(default=True, db_index=True)

    class Meta:
        app_label = "cms"
        db_table = "media_mediaasset"
        verbose_name = "Media Asset"
        verbose_name_plural = "Media Assets"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return self.title

    def save(self, *args, **kwargs):
        if self.image_file and not getattr(self.image_file, "_optimized", False):
            self.image_file = optimize_uploaded_image(self.image_file)
            self.image_file._optimized = True
            self.file_size_bytes = self.image_file.size or 0
        elif self.document_file:
            self.file_size_bytes = self.document_file.size or 0
        super().save(*args, **kwargs)
