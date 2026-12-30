from django.db import models

from apps.cms.modules.core.models import (
    LanguageChoices,
    MultilingualSEOFields,
    PublishableWorkflowModel,
    TimeStampedModel,
)
from apps.cms.modules.core.validators import validate_document_file


class PublicationCategoryChoices(models.TextChoices):
    REPORT = "report", "Reports"
    OFFICIAL_DOCUMENT = "official_document", "Official Documents"
    POLICY = "policy", "Policies"
    GUIDELINE = "guideline", "Guidelines"
    RESEARCH = "research", "Research Publications"


class PublicationAccessChoices(models.TextChoices):
    PUBLIC = "public", "Public"
    INTERNAL = "internal", "Internal Only"


class Publication(PublishableWorkflowModel):
    slug = models.SlugField(max_length=180, unique=True)
    category = models.CharField(
        max_length=40,
        choices=PublicationCategoryChoices.choices,
        default=PublicationCategoryChoices.OFFICIAL_DOCUMENT,
        db_index=True,
    )
    document_file = models.FileField(
        upload_to="publications/%Y/%m/",
        validators=[validate_document_file],
    )
    access_status = models.CharField(
        max_length=20,
        choices=PublicationAccessChoices.choices,
        default=PublicationAccessChoices.PUBLIC,
        db_index=True,
    )
    file_size_bytes = models.PositiveBigIntegerField(default=0, editable=False)

    class Meta:
        app_label = "cms"
        db_table = "publications_publication"
        verbose_name = "Publication"
        verbose_name_plural = "Publications"
        ordering = ["-published_at", "-created_at"]

    def __str__(self) -> str:
        trans = self.translations.first()
        return trans.title if trans else self.slug

    def save(self, *args, **kwargs):
        if self.document_file:
            self.file_size_bytes = self.document_file.size or 0
        super().save(*args, **kwargs)

    def get_translation(self, lang: str = "en"):
        return (
            self.translations.filter(language=lang).first()
            or self.translations.filter(language="en").first()
            or self.translations.first()
        )


class PublicationTranslation(TimeStampedModel, MultilingualSEOFields):
    publication = models.ForeignKey(Publication, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    title = models.CharField(max_length=255)
    description = models.TextField()

    class Meta:
        app_label = "cms"
        db_table = "publications_publicationtranslation"
        constraints = [
            models.UniqueConstraint(fields=["publication", "language"], name="unique_publication_language"),
        ]

    def __str__(self) -> str:
        return f"{self.title} [{self.language}]"
