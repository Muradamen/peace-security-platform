from django.db import models

from apps.cms.modules.core.models import TimeStampedModel
from apps.cms.modules.core.validators import validate_safe_url


class SocialLink(TimeStampedModel):
    platform = models.CharField(max_length=60)
    label = models.CharField(max_length=120)
    url = models.URLField(max_length=500, validators=[validate_safe_url])
    is_verified = models.BooleanField(default=False, db_index=True)
    is_active = models.BooleanField(default=True, db_index=True)
    display_order = models.PositiveIntegerField(default=0)

    class Meta:
        app_label = "cms"
        db_table = "social_sociallink"
        verbose_name = "Social Media Link"
        verbose_name_plural = "Social Media Links"
        ordering = ["display_order", "platform"]

    def __str__(self) -> str:
        return f"{self.platform}: {self.url}"
