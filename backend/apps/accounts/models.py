from django.contrib.auth.models import AbstractUser
from django.db import models


class RoleChoices(models.TextChoices):
    SUPER_ADMIN = "super_admin", "Super Administrator"
    CMS_ADMIN = "cms_admin", "CMS Administrator"
    EDITOR = "editor", "Editor"
    PUBLISHER = "publisher", "Publisher"
    NEWS_OFFICER = "news_officer", "News Officer"
    COMM_OFFICER = "comm_officer", "Communication Officer"
    VIEWER = "viewer", "Viewer"


class User(AbstractUser):
    email = models.EmailField(unique=True)
    role = models.CharField(
        max_length=32,
        choices=RoleChoices.choices,
        default=RoleChoices.VIEWER,
        db_index=True,
    )
    job_title = models.CharField(max_length=150, blank=True)
    department_name = models.CharField(max_length=150, blank=True)
    phone_number = models.CharField(max_length=40, blank=True)
    must_change_password = models.BooleanField(default=False)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        verbose_name = "CMS User"
        verbose_name_plural = "CMS Users"
        ordering = ["username"]

    def __str__(self) -> str:
        return f"{self.get_full_name() or self.username} ({self.get_role_display()})"

    @property
    def is_super_admin(self) -> bool:
        return self.is_superuser or self.role == RoleChoices.SUPER_ADMIN

    @property
    def can_publish_content(self) -> bool:
        return self.is_super_admin or self.role in {
            RoleChoices.CMS_ADMIN,
            RoleChoices.PUBLISHER,
        }

    @property
    def can_manage_users(self) -> bool:
        return self.is_super_admin or self.role == RoleChoices.CMS_ADMIN
