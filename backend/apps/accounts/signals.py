from django.contrib.auth.models import Group, Permission
from django.db.models.signals import post_save
from django.dispatch import receiver

from .models import RoleChoices, User

_CMS_MODELS = [
    "sitesetting",
    "heroslide", "heroslidetranslation",
    "bureaustatistic", "bureaustatistictranslation",
    "partnerorganization", "partnerorganizationtranslation",
    "page", "pagetranslation",
    "newscategory", "newstag", "newsarticle", "newsarticletranslation", "newsimage", "newsattachment",
    "announcement", "announcementtranslation",
    "publication", "publicationtranslation",
    "institutionalservice", "institutionalservicetranslation",
    "department", "departmenttranslation",
    "mediacategory", "mediaasset",
    "galleryalbum", "galleryalbumtranslation", "galleryphoto",
    "contactinfo", "contactsubmission",
    "sociallink",
]

_EDITORIAL_MODELS = [
    "heroslide", "heroslidetranslation",
    "bureaustatistic", "bureaustatistictranslation",
    "partnerorganization", "partnerorganizationtranslation",
    "page", "pagetranslation",
    "newscategory", "newstag", "newsarticle", "newsarticletranslation", "newsimage", "newsattachment",
    "announcement", "announcementtranslation",
    "publication", "publicationtranslation",
    "institutionalservice", "institutionalservicetranslation",
    "department", "departmenttranslation",
    "mediacategory", "mediaasset",
    "galleryalbum", "galleryalbumtranslation", "galleryphoto",
]

_NEWS_MODELS = [
    "newscategory", "newstag", "newsarticle", "newsarticletranslation", "newsimage", "newsattachment",
    "mediacategory", "mediaasset",
]

_COMM_MODELS = [
    "announcement", "announcementtranslation",
    "publication", "publicationtranslation",
    "sociallink",
    "contactinfo", "contactsubmission",
    "mediacategory", "mediaasset",
]

ROLE_GROUP_PERMISSIONS = {
    RoleChoices.SUPER_ADMIN: "__all__",
    RoleChoices.CMS_ADMIN: _CMS_MODELS,
    RoleChoices.EDITOR: _EDITORIAL_MODELS,
    RoleChoices.PUBLISHER: _EDITORIAL_MODELS,
    RoleChoices.NEWS_OFFICER: _NEWS_MODELS,
    RoleChoices.COMM_OFFICER: _COMM_MODELS,
    RoleChoices.VIEWER: "view_only",
}


def sync_user_group(user: User) -> None:
    group, _ = Group.objects.get_or_create(name=user.role)
    if not group.permissions.exists():
        rule = ROLE_GROUP_PERMISSIONS.get(user.role, "view_only")
        if rule == "__all__":
            group.permissions.set(Permission.objects.all())
        elif rule == "view_only":
            group.permissions.set(
                Permission.objects.filter(codename__startswith="view_")
                .exclude(content_type__app_label="accounts")
                .exclude(content_type__model="auditlog")
            )
        elif isinstance(rule, list):
            perms = Permission.objects.filter(
                content_type__app_label="cms",
                content_type__model__in=rule,
            )
            if user.role == RoleChoices.EDITOR:
                perms = perms.exclude(codename__startswith="delete_")
            group.permissions.set(perms)

    # Keep Django Group membership aligned with role
    role_names = [choice[0] for choice in RoleChoices.choices]
    user.groups.remove(*user.groups.filter(name__in=role_names))
    user.groups.add(group)


@receiver(post_save, sender=User)
def assign_role_group_and_staff(sender, instance: User, created: bool, **kwargs) -> None:
    should_be_staff = instance.is_superuser or instance.role in {
        RoleChoices.SUPER_ADMIN,
        RoleChoices.CMS_ADMIN,
        RoleChoices.EDITOR,
        RoleChoices.PUBLISHER,
        RoleChoices.NEWS_OFFICER,
        RoleChoices.COMM_OFFICER,
        RoleChoices.VIEWER,
    }
    if instance.is_staff != should_be_staff:
        User.objects.filter(pk=instance.pk).update(is_staff=should_be_staff)
    try:
        sync_user_group(instance)
    except Exception:
        # Ignore during initial migration before auth_permission table is populated
        pass
