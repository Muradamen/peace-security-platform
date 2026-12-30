from django.db import models

from apps.cms.modules.core.models import TimeStampedModel


class ContactInfo(TimeStampedModel):
    office_address_en = models.CharField(max_length=255, default="Harar, Harari People's Regional State, Ethiopia")
    office_address_om = models.CharField(max_length=255, default="Harar, Naannoo Hararii, Itoophiyaa")
    office_address_am = models.CharField(max_length=255, default="ሐረር፣ የሐረሪ ክልል፣ ኢትዮጵያ")
    office_hours_en = models.CharField(max_length=150, default="Monday – Friday: 8:30 AM – 5:30 PM (EAT)")
    office_hours_om = models.CharField(max_length=150, default="Wiixata – Jimaata: 8:30 AM – 5:30 PM")
    office_hours_am = models.CharField(max_length=150, default="ሰኞ – ዓርብ፡ ከጠዋቱ 2፡30 – 11፡30")
    primary_phone = models.CharField(max_length=50, blank=True, help_text="Enter verified official phone number only.")
    secondary_phone = models.CharField(max_length=50, blank=True)
    official_email = models.EmailField(blank=True, help_text="Enter verified official email address only.")
    is_active = models.BooleanField(default=True)

    class Meta:
        app_label = "cms"
        db_table = "contact_contactinfo"
        verbose_name = "Official Contact Information"
        verbose_name_plural = "Official Contact Information"

    def __str__(self) -> str:
        return self.office_address_en


class SubmissionStatus(models.TextChoices):
    NEW = "new", "New"
    IN_REVIEW = "in_review", "In Review"
    RESPONDED = "responded", "Responded"
    ARCHIVED = "archived", "Archived"


class ContactSubmission(TimeStampedModel):
    full_name = models.CharField(max_length=150)
    contact_info = models.CharField(max_length=180)
    subject = models.CharField(max_length=150)
    message = models.TextField(max_length=4000)
    language = models.CharField(max_length=10, default="en")
    status = models.CharField(
        max_length=20,
        choices=SubmissionStatus.choices,
        default=SubmissionStatus.NEW,
        db_index=True,
    )
    ip_address = models.GenericIPAddressField(null=True, blank=True)

    class Meta:
        app_label = "cms"
        db_table = "contact_contactsubmission"
        verbose_name = "Public Inquiry Submission"
        verbose_name_plural = "Public Inquiry Submissions"
        ordering = ["-created_at"]

    def __str__(self) -> str:
        return f"{self.full_name} — {self.subject}"
