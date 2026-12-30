from django.db import models
from django.utils import timezone

from apps.cms.modules.core.models import LanguageChoices, TimeStampedModel
from apps.cms.modules.core.validators import optimize_uploaded_image, validate_image_file, validate_safe_url


class HeroSlide(TimeStampedModel):
    slug = models.SlugField(max_length=140, unique=True)
    image = models.ImageField(upload_to="hero_slides/%Y/%m/", validators=[validate_image_file])
    display_order = models.PositiveIntegerField(default=0, db_index=True)
    start_date = models.DateTimeField(null=True, blank=True, db_index=True)
    end_date = models.DateTimeField(null=True, blank=True, db_index=True)
    is_active = models.BooleanField(default=True, db_index=True)

    class Meta:
        verbose_name = "Hero Slide"
        verbose_name_plural = "Hero Slides"
        ordering = ["display_order", "-created_at"]

    def __str__(self) -> str:
        trans = self.translations.first()
        return trans.title if trans else self.slug

    def save(self, *args, **kwargs):
        if self.image and not getattr(self.image, "_optimized", False):
            self.image = optimize_uploaded_image(self.image)
            self.image._optimized = True
        super().save(*args, **kwargs)

    def is_currently_active(self) -> bool:
        if not self.is_active:
            return False
        now = timezone.now()
        if self.start_date and self.start_date > now:
            return False
        if self.end_date and self.end_date < now:
            return False
        return True

    def get_translation(self, lang: str = "en"):
        return (
            self.translations.filter(language=lang).first()
            or self.translations.filter(language="en").first()
            or self.translations.first()
        )


class HeroSlideTranslation(TimeStampedModel):
    slide = models.ForeignKey(HeroSlide, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    title = models.CharField(max_length=200)
    subtitle = models.CharField(max_length=255, blank=True)
    description = models.TextField(blank=True)
    alt_text = models.CharField(max_length=255)
    cta_title = models.CharField(max_length=80, blank=True)
    cta_url = models.CharField(max_length=255, blank=True, validators=[validate_safe_url])
    secondary_cta_title = models.CharField(max_length=80, blank=True)
    secondary_cta_url = models.CharField(max_length=255, blank=True, validators=[validate_safe_url])

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["slide", "language"], name="unique_hero_slide_language"),
        ]

    def __str__(self) -> str:
        return f"{self.title} [{self.language}]"


class BureauStatistic(TimeStampedModel):
    slug = models.SlugField(max_length=120, unique=True)
    value = models.CharField(max_length=60, help_text="Verified official figure only (no fabricated values).")
    source_reference = models.CharField(max_length=255, help_text="Official source or report verifying this figure.")
    is_verified = models.BooleanField(default=False, db_index=True)
    is_active = models.BooleanField(default=True, db_index=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        verbose_name = "Verified Bureau Statistic"
        verbose_name_plural = "Verified Bureau Statistics"
        ordering = ["display_order", "slug"]

    def __str__(self) -> str:
        return f"{self.slug}: {self.value}"

    def get_translation(self, lang: str = "en"):
        return (
            self.translations.filter(language=lang).first()
            or self.translations.filter(language="en").first()
            or self.translations.first()
        )


class BureauStatisticTranslation(TimeStampedModel):
    statistic = models.ForeignKey(BureauStatistic, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    label = models.CharField(max_length=160)
    unit_note = models.CharField(max_length=160, blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["statistic", "language"], name="unique_statistic_language"),
        ]

    def __str__(self) -> str:
        return f"{self.label} [{self.language}]"


class PartnerTypeChoices(models.TextChoices):
    GOVERNMENT = "government", "Regional & Federal Government"
    COMMUNITY = "community", "Community & Traditional Elders"
    CIVIC = "civic", "Civic & Faith-Based Organizations"
    ACADEMIC = "academic", "Academic & Research Institutions"
    INTERNATIONAL = "international", "Development & Humanitarian Partners"


class PartnerOrganization(TimeStampedModel):
    slug = models.SlugField(max_length=140, unique=True)
    partner_type = models.CharField(
        max_length=30,
        choices=PartnerTypeChoices.choices,
        default=PartnerTypeChoices.GOVERNMENT,
        db_index=True,
    )
    logo = models.ImageField(
        upload_to="partners/%Y/%m/",
        blank=True,
        null=True,
        validators=[validate_image_file],
    )
    website_url = models.CharField(max_length=255, blank=True, validators=[validate_safe_url])
    is_verified = models.BooleanField(default=False, db_index=True)
    is_active = models.BooleanField(default=True, db_index=True)
    display_order = models.PositiveIntegerField(default=0, db_index=True)

    class Meta:
        verbose_name = "Institutional Partner"
        verbose_name_plural = "Institutional Partners"
        ordering = ["display_order", "slug"]

    def __str__(self) -> str:
        trans = self.translations.first()
        return trans.name if trans else self.slug

    def save(self, *args, **kwargs):
        if self.logo and not getattr(self.logo, "_committed", True) and not getattr(self.logo, "_optimized", False):
            self.logo = optimize_uploaded_image(self.logo, max_width=600)
            self.logo._optimized = True
        super().save(*args, **kwargs)

    def get_translation(self, lang: str = "en"):
        return (
            self.translations.filter(language=lang).first()
            or self.translations.filter(language="en").first()
            or self.translations.first()
        )


class PartnerOrganizationTranslation(TimeStampedModel):
    partner = models.ForeignKey(PartnerOrganization, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    name = models.CharField(max_length=200)
    description = models.TextField(blank=True)

    class Meta:
        constraints = [
            models.UniqueConstraint(fields=["partner", "language"], name="unique_partner_language"),
        ]

    def __str__(self) -> str:
        return f"{self.name} [{self.language}]"


# Unified CMS model registration (tables collected inside the single 'cms' app)
from apps.cms.modules.core.models import SiteSetting  # noqa: E402, F401
from apps.cms.modules.audit.models import AuditLog  # noqa: E402, F401
from apps.cms.modules.pages.models import Page, PageTranslation  # noqa: E402, F401
from apps.cms.modules.news.models import (  # noqa: E402, F401
    NewsArticle,
    NewsArticleTranslation,
    NewsAttachment,
    NewsCategory,
    NewsImage,
    NewsTag,
)
from apps.cms.modules.announcements.models import Announcement, AnnouncementTranslation  # noqa: E402, F401
from apps.cms.modules.publications.models import Publication, PublicationTranslation  # noqa: E402, F401
from apps.cms.modules.services.models import (  # noqa: E402, F401
    InstitutionalService,
    InstitutionalServiceTranslation,
)
from apps.cms.modules.departments.models import Department, DepartmentTranslation  # noqa: E402, F401
from apps.cms.modules.media.models import MediaAsset, MediaCategory  # noqa: E402, F401
from apps.cms.modules.gallery.models import (  # noqa: E402, F401
    GalleryAlbum,
    GalleryAlbumTranslation,
    GalleryPhoto,
)
from apps.cms.modules.contact.models import ContactInfo, ContactSubmission  # noqa: E402, F401
from apps.cms.modules.social.models import SocialLink  # noqa: E402, F401
