from django.db import models

from apps.cms.modules.core.models import (
    LanguageChoices,
    MultilingualSEOFields,
    PublishableWorkflowModel,
    TimeStampedModel,
)
from apps.cms.modules.core.validators import validate_document_file


class AnnouncementPriority(models.TextChoices):
    NORMAL = "normal", "Normal"
    HIGH = "high", "High"
    URGENT = "urgent", "Urgent"


class Announcement(PublishableWorkflowModel):
    slug = models.SlugField(max_length=180, unique=True)
    category = models.CharField(max_length=120, default="General Notice")
    priority = models.CharField(
        max_length=20,
        choices=AnnouncementPriority.choices,
        default=AnnouncementPriority.NORMAL,
        db_index=True,
    )
    attachment = models.FileField(
        upload_to="announcements/%Y/%m/",
        blank=True,
        null=True,
        validators=[validate_document_file],
    )
    is_event = models.BooleanField(default=False, db_index=True)
    event_date = models.DateTimeField(null=True, blank=True, db_index=True)
    event_location = models.CharField(max_length=255, blank=True)
    expires_at = models.DateTimeField(null=True, blank=True, db_index=True)

    class Meta:
        app_label = "cms"
        db_table = "announcements_announcement"
        verbose_name = "Announcement"
        verbose_name_plural = "Announcements"
        ordering = ["-published_at", "-created_at"]

    def __str__(self) -> str:
        trans = self.translations.first()
        return trans.title if trans else self.slug

    def get_translation(self, lang: str = "en"):
        return (
            self.translations.filter(language=lang).first()
            or self.translations.filter(language="en").first()
            or self.translations.first()
        )


class AnnouncementTranslation(TimeStampedModel, MultilingualSEOFields):
    announcement = models.ForeignKey(Announcement, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    title = models.CharField(max_length=255)
    description = models.TextField()

    class Meta:
        app_label = "cms"
        db_table = "announcements_announcementtranslation"
        constraints = [
            models.UniqueConstraint(fields=["announcement", "language"], name="unique_announcement_language"),
        ]

    def __str__(self) -> str:
        return f"{self.title} [{self.language}]"
