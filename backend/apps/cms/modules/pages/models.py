from django.db import models

from apps.cms.modules.core.models import (
    LanguageChoices,
    MultilingualSEOFields,
    PublishableWorkflowModel,
    TimeStampedModel,
)
from apps.cms.modules.core.validators import optimize_uploaded_image, validate_image_file


class PageKeyChoices(models.TextChoices):
    ABOUT = "about", "About Us"
    MISSION_VISION = "mission-vision", "Mission and Vision"
    MANDATE = "mandate", "Institutional Mandate"
    STRUCTURE = "structure", "Organizational Structure"
    DEPARTMENTS = "departments", "Departments"
    PEACE_BUILDING = "peace-building", "Peace Building"
    PUBLIC_SECURITY = "public-security", "Public Security"
    COMMUNITY_ENGAGEMENT = "community-engagement", "Community Engagement"
    LEADERSHIP = "leadership", "Leadership"
    HISTORY = "history", "History of the Bureau"
    CONTACT = "contact", "Contact"
    CUSTOM = "custom", "Custom Page"


class Page(PublishableWorkflowModel):
    page_key = models.CharField(max_length=50, choices=PageKeyChoices.choices, default=PageKeyChoices.CUSTOM, db_index=True)
    slug = models.SlugField(max_length=160, unique=True)
    featured_image = models.ImageField(upload_to="pages/%Y/%m/", blank=True, null=True, validators=[validate_image_file])
    display_order = models.PositiveIntegerField(default=0)
    show_in_navigation = models.BooleanField(default=True)

    class Meta:
        app_label = "cms"
        db_table = "pages_page"
        verbose_name = "CMS Page"
        verbose_name_plural = "CMS Pages"
        ordering = ["display_order", "slug"]

    def __str__(self) -> str:
        first = self.translations.first()
        return first.title if first else self.slug

    def save(self, *args, **kwargs):
        if self.featured_image and not getattr(self.featured_image, "_optimized", False):
            self.featured_image = optimize_uploaded_image(self.featured_image)
            self.featured_image._optimized = True
        super().save(*args, **kwargs)

    def get_translation(self, lang: str = "en"):
        trans = self.translations.filter(language=lang).first()
        if trans:
            return trans
        return self.translations.filter(language="en").first() or self.translations.first()


class PageTranslation(TimeStampedModel, MultilingualSEOFields):
    page = models.ForeignKey(Page, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    title = models.CharField(max_length=255)
    subtitle = models.CharField(max_length=400, blank=True)
    description = models.TextField(blank=True)
    content = models.TextField()
    sections_json = models.JSONField(default=list, blank=True, help_text="Optional structured sections for pillars/cards")

    class Meta:
        app_label = "cms"
        db_table = "pages_pagetranslation"
        verbose_name = "Page Translation"
        verbose_name_plural = "Page Translations"
        constraints = [
            models.UniqueConstraint(fields=["page", "language"], name="unique_page_language_translation"),
        ]

    def __str__(self) -> str:
        return f"{self.title} [{self.language}]"
