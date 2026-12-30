from django.db import models

from apps.cms.modules.core.models import LanguageChoices, TimeStampedModel
from apps.cms.modules.core.validators import optimize_uploaded_image, validate_image_file


class Department(TimeStampedModel):
    slug = models.SlugField(max_length=140, unique=True)
    image = models.ImageField(upload_to="departments/%Y/%m/", blank=True, null=True, validators=[validate_image_file])
    director_name = models.CharField(max_length=150, blank=True)
    director_title = models.CharField(max_length=150, blank=True)
    director_bio_authorized = models.BooleanField(default=False, help_text="Display director info publicly only when officially authorized.")
    contact_email = models.EmailField(blank=True)
    contact_phone = models.CharField(max_length=40, blank=True)
    display_order = models.PositiveIntegerField(default=0, db_index=True)
    is_active = models.BooleanField(default=True, db_index=True)

    class Meta:
        app_label = "cms"
        db_table = "departments_department"
        verbose_name = "Department"
        verbose_name_plural = "Departments"
        ordering = ["display_order", "slug"]

    def __str__(self) -> str:
        trans = self.translations.first()
        return trans.name if trans else self.slug

    def save(self, *args, **kwargs):
        if self.image and not getattr(self.image, "_optimized", False):
            self.image = optimize_uploaded_image(self.image)
            self.image._optimized = True
        super().save(*args, **kwargs)

    def get_translation(self, lang: str = "en"):
        return (
            self.translations.filter(language=lang).first()
            or self.translations.filter(language="en").first()
            or self.translations.first()
        )


class DepartmentTranslation(TimeStampedModel):
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name="translations")
    language = models.CharField(max_length=5, choices=LanguageChoices.choices, db_index=True)
    name = models.CharField(max_length=200)
    description = models.TextField()
    responsibilities = models.JSONField(default=list, blank=True)

    class Meta:
        app_label = "cms"
        db_table = "departments_departmenttranslation"
        constraints = [
            models.UniqueConstraint(fields=["department", "language"], name="unique_department_language"),
        ]

    def __str__(self) -> str:
        return f"{self.name} [{self.language}]"
