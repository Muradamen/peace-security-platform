from django.db import models

from apps.cms.modules.core.models import LanguageChoices, TimeStampedModel
from apps.cms.modules.core.validators import validate_safe_url


class ServiceKindChoices(models.TextChoices):
    CORE_PRIORITY = "core_priority", "Core Mandate & Priority"
    DIGITAL_SERVICE = "digital_service", "Digital Public Service"


class InstitutionalService(TimeStampedModel):
    slug = models.SlugField(max_length=140, unique=True)
    service_kind = models.CharField(
        max_length=30,
        choices=ServiceKindChoices.choices,
        default=ServiceKindChoices.CORE_PRIORITY,
        db_index=True,
    )
    icon_name = models.CharField(max_length=60, default="shield")
    target_url = models.CharField(max_length=255, blank=True, validators=[validate_safe_url])
    display_order = models.PositiveIntegerField(default=0, db_index=True)
    is_active = models.BooleanField(default=True, db_index=True)

    class Meta:
        app_label = "cms"
        db_table = "services_institutionalservice"
        verbose_name = "Institutional Service"
        verbose_name_plural = "Institutional Services"
        ordering = ["display_order", "slug"]

    def __str__(self) -> str:
        trans = self.translations.first()
        return trans.title if trans else self.slug

    def get_translation(self, lang: str = "en"):
        return (
            self.translations.filter(language=lang).first()
            or self.translations.filter(language="en").first()
            or self.translations.first()
        )


class InstitutionalServiceTranslation(TimeStampedModel):
    service = models.ForeignKey(InstitutionalService, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    title = models.CharField(max_length=200)
    description = models.TextField()

    class Meta:
        app_label = "cms"
        db_table = "services_institutionalservicetranslation"
        constraints = [
            models.UniqueConstraint(fields=["service", "language"], name="unique_service_language"),
        ]

    def __str__(self) -> str:
        return f"{self.title} [{self.language}]"
