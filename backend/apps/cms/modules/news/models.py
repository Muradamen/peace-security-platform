from django.db import models

from apps.cms.modules.core.models import (
    LanguageChoices,
    MultilingualSEOFields,
    PublishableWorkflowModel,
    TimeStampedModel,
)
from apps.cms.modules.core.validators import optimize_uploaded_image, validate_document_file, validate_image_file


class NewsCategory(TimeStampedModel):
    slug = models.SlugField(max_length=120, unique=True)
    name_en = models.CharField(max_length=120)
    name_om = models.CharField(max_length=120, blank=True)
    name_am = models.CharField(max_length=120, blank=True)

    class Meta:
        app_label = "cms"
        db_table = "news_newscategory"
        verbose_name = "News Category"
        verbose_name_plural = "News Categories"
        ordering = ["name_en"]

    def __str__(self) -> str:
        return self.name_en

    def get_name(self, lang: str = "en") -> str:
        return getattr(self, f"name_{lang}", "") or self.name_en


class NewsTag(TimeStampedModel):
    slug = models.SlugField(max_length=100, unique=True)
    name = models.CharField(max_length=100, unique=True)

    class Meta:
        app_label = "cms"
        db_table = "news_newstag"
        ordering = ["name"]

    def __str__(self) -> str:
        return self.name


class NewsArticle(PublishableWorkflowModel):
    slug = models.SlugField(max_length=200, unique=True)
    category = models.ForeignKey(NewsCategory, on_delete=models.PROTECT, related_name="articles")
    tags = models.ManyToManyField(NewsTag, blank=True, related_name="articles")
    featured_image = models.ImageField(upload_to="news/featured/%Y/%m/", blank=True, null=True, validators=[validate_image_file])
    featured_image_alt = models.CharField(max_length=255, blank=True)
    is_featured = models.BooleanField(default=False, db_index=True)
    related_articles = models.ManyToManyField("self", blank=True, symmetrical=True)

    class Meta:
        app_label = "cms"
        db_table = "news_newsarticle"
        verbose_name = "News Article"
        verbose_name_plural = "News Articles"
        ordering = ["-published_at", "-created_at"]
        indexes = [
            models.Index(fields=["status", "published_at"]),
            models.Index(fields=["is_featured", "status"]),
        ]

    def __str__(self) -> str:
        trans = self.translations.first()
        return trans.title if trans else self.slug

    def save(self, *args, **kwargs):
        if self.featured_image and not getattr(self.featured_image, "_optimized", False):
            self.featured_image = optimize_uploaded_image(self.featured_image)
            self.featured_image._optimized = True
        super().save(*args, **kwargs)

    def get_translation(self, lang: str = "en"):
        return (
            self.translations.filter(language=lang).first()
            or self.translations.filter(language="en").first()
            or self.translations.first()
        )


class NewsArticleTranslation(TimeStampedModel, MultilingualSEOFields):
    article = models.ForeignKey(NewsArticle, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    title = models.CharField(max_length=255)
    excerpt = models.TextField()
    body = models.TextField()

    class Meta:
        app_label = "cms"
        db_table = "news_newsarticletranslation"
        verbose_name = "News Article Translation"
        verbose_name_plural = "News Article Translations"
        constraints = [
            models.UniqueConstraint(fields=["article", "language"], name="unique_news_article_language"),
        ]

    def __str__(self) -> str:
        return f"{self.title} [{self.language}]"


class NewsImage(TimeStampedModel):
    article = models.ForeignKey(NewsArticle, on_delete=models.CASCADE, related_name="gallery_images")
    image = models.ImageField(upload_to="news/gallery/%Y/%m/", validators=[validate_image_file])
    caption = models.CharField(max_length=255, blank=True)
    alt_text = models.CharField(max_length=255, blank=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        app_label = "cms"
        db_table = "news_newsimage"
        ordering = ["display_order", "id"]

    def save(self, *args, **kwargs):
        if self.image and not getattr(self.image, "_optimized", False):
            self.image = optimize_uploaded_image(self.image)
            self.image._optimized = True
        super().save(*args, **kwargs)


class NewsAttachment(TimeStampedModel):
    article = models.ForeignKey(NewsArticle, on_delete=models.CASCADE, related_name="attachments")
    title = models.CharField(max_length=255)
    file = models.FileField(upload_to="news/attachments/%Y/%m/", validators=[validate_document_file])

    def __str__(self) -> str:
        return self.title

    class Meta:
        app_label = "cms"
        db_table = "news_newsattachment"

