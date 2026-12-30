from django.conf import settings
from django.db import models
from django.utils import timezone

from .validators import optimize_uploaded_image, validate_image_file


class LanguageChoices(models.TextChoices):
    EN = "en", "English"
    OM = "om", "Afaan Oromoo"
    AM = "am", "Amharic"


class WorkflowStatusChoices(models.TextChoices):
    DRAFT = "draft", "Draft"
    PENDING_REVIEW = "pending_review", "Pending Review"
    APPROVED = "approved", "Approved"
    PUBLISHED = "published", "Published"
    ARCHIVED = "archived", "Archived"


class TimeStampedModel(models.Model):
    created_at = models.DateTimeField(auto_now_add=True, db_index=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        abstract = True


class PublishableWorkflowModel(TimeStampedModel):
    status = models.CharField(
        max_length=20,
        choices=WorkflowStatusChoices.choices,
        default=WorkflowStatusChoices.DRAFT,
        db_index=True,
    )
    author = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.PROTECT,
        related_name="%(app_label)s_%(class)s_authored",
        null=True,
        blank=True,
    )
    reviewed_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        related_name="%(app_label)s_%(class)s_reviewed",
        null=True,
        blank=True,
    )
    published_by = models.ForeignKey(
        settings.AUTH_USER_MODEL,
        on_delete=models.SET_NULL,
        related_name="%(app_label)s_%(class)s_published",
        null=True,
        blank=True,
    )
    published_at = models.DateTimeField(null=True, blank=True, db_index=True)
    scheduled_publish_at = models.DateTimeField(null=True, blank=True, db_index=True)

    class Meta:
        abstract = True

    def is_publicly_visible(self) -> bool:
        if self.status != WorkflowStatusChoices.PUBLISHED:
            return False
        now = timezone.now()
        if self.scheduled_publish_at and self.scheduled_publish_at > now:
            return False
        return True


class MultilingualSEOFields(models.Model):
    seo_title = models.CharField(max_length=255, blank=True)
    seo_description = models.TextField(blank=True)

    class Meta:
        abstract = True


class SiteSetting(TimeStampedModel):
    # Official full institutional names
    bureau_name_en = models.CharField(
        max_length=200,
        default="Harari Region Peace and Security Bureau",
    )
    bureau_name_om = models.CharField(
        max_length=200,
        default="Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii",
    )
    bureau_name_am = models.CharField(
        max_length=200,
        default="የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ",
    )

    # Alternative extended Afaan Oromoo version (configurable via CMS)
    extended_name_om = models.CharField(
        max_length=200,
        default="Biiroo Bulchiinsa Nageenyaa fi Tasgabbii Naannoo Hararii",
    )
    use_extended_name_om = models.BooleanField(
        default=False,
        help_text="Use the extended Afaan Oromoo institutional name across main website identity.",
    )

    # Compact / short institutional names
    short_name_en = models.CharField(
        max_length=120,
        default="Harari Peace & Security Bureau",
    )
    short_name_om = models.CharField(
        max_length=120,
        default="Biiroo Nageenyaa fi Tasgabbii",
    )
    short_name_am = models.CharField(
        max_length=120,
        default="የሐረሪ ክልል ሰላምና ጸጥታ ቢሮ",
    )

    # Official trilingual peace motto (exact spelling & punctuation)
    motto_en = models.TextField(
        default="Peace for all!!\nAll for peace!!",
    )
    motto_om = models.TextField(
        default="Nagaa hundaaf!!\nHundi nagaaf!!",
    )
    motto_am = models.TextField(
        default="ሰላም ለሁሉም!!\nሁሉም ለሰላም!!",
    )

    # Official branding & taglines
    official_logo = models.ImageField(
        upload_to="institutional/",
        blank=True,
        null=True,
        validators=[validate_image_file],
    )
    tagline_en = models.CharField(
        max_length=255,
        default="Harari People's Regional State · Official Portal",
    )
    tagline_om = models.CharField(
        max_length=255,
        default="Mootummaa Naannoo Hararii · Marsariitii Seera Qabeessa",
    )
    tagline_am = models.CharField(
        max_length=255,
        default="የሐረሪ ሕዝቦች ክልላዊ መንግሥት · ይፋዊ ፖርታል",
    )

    # Display toggles
    show_motto_in_hero = models.BooleanField(
        default=True,
        help_text="Display the official peace motto in the homepage hero section.",
    )
    show_trilingual_motto_in_footer = models.BooleanField(
        default=True,
        help_text="Display optional trilingual motto badges alongside the active language motto in the footer.",
    )

    # Footer copyright statements
    footer_copyright_en = models.CharField(
        max_length=255,
        default="Harari Region Peace and Security Bureau. All rights reserved.",
    )
    footer_copyright_om = models.CharField(
        max_length=255,
        default="Biiroo Nageenyaa fi Tasgabbii Naannoo Hararii. Mirgi hundaa eegamaadha.",
    )
    footer_copyright_am = models.CharField(
        max_length=255,
        default="የሐረሪ ክልል ሰላምና ጸጥታ አስተዳደር ቢሮ። መብቱ በህግ የተጠበቀ ነው።",
    )

    default_language = models.CharField(
        max_length=5,
        choices=LanguageChoices.choices,
        default=LanguageChoices.EN,
    )
    maintenance_mode = models.BooleanField(default=False)

    class Meta:
        app_label = "cms"
        db_table = "core_sitesetting"
        verbose_name = "Institutional Identity & Site Setting"
        verbose_name_plural = "Institutional Identity & Site Settings"

    def __str__(self) -> str:
        return self.bureau_name_en

    def save(self, *args, **kwargs):
        if self.official_logo and not getattr(self.official_logo, "_optimized", False):
            self.official_logo = optimize_uploaded_image(self.official_logo, max_width=800)
            self.official_logo._optimized = True
        super().save(*args, **kwargs)

    def get_bureau_name(self, lang: str = "en") -> str:
        if lang == "om":
            if self.use_extended_name_om and self.extended_name_om:
                return self.extended_name_om
            return self.bureau_name_om
        if lang == "am":
            return self.bureau_name_am
        return self.bureau_name_en

    def get_short_name(self, lang: str = "en") -> str:
        return getattr(self, f"short_name_{lang}", None) or self.short_name_en

    def get_motto(self, lang: str = "en") -> str:
        return getattr(self, f"motto_{lang}", None) or self.motto_en

    def get_tagline(self, lang: str = "en") -> str:
        return getattr(self, f"tagline_{lang}", None) or self.tagline_en

    def get_footer_copyright(self, lang: str = "en") -> str:
        return getattr(self, f"footer_copyright_{lang}", None) or self.footer_copyright_en
