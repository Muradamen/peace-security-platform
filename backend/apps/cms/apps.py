from django.apps import AppConfig


class CmsConfig(AppConfig):
    default_auto_field = "django.db.models.BigAutoField"
    name = "apps.cms"
    verbose_name = "CMS (Content & Portal Management)"

    def ready(self) -> None:
        from apps.cms.modules.audit import signals  # noqa: F401
        from apps.cms.modules.core import admin as _core_admin  # noqa: F401
        from apps.cms.modules.audit import admin as _audit_admin  # noqa: F401
        from apps.cms.modules.pages import admin as _pages_admin  # noqa: F401
        from apps.cms.modules.news import admin as _news_admin  # noqa: F401
        from apps.cms.modules.announcements import admin as _announcements_admin  # noqa: F401
        from apps.cms.modules.publications import admin as _publications_admin  # noqa: F401
        from apps.cms.modules.services import admin as _services_admin  # noqa: F401
        from apps.cms.modules.departments import admin as _departments_admin  # noqa: F401
        from apps.cms.modules.media import admin as _media_admin  # noqa: F401
        from apps.cms.modules.gallery import admin as _gallery_admin  # noqa: F401
        from apps.cms.modules.contact import admin as _contact_admin  # noqa: F401
        from apps.cms.modules.social import admin as _social_admin  # noqa: F401
