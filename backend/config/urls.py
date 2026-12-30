from django.conf import settings
from django.conf.urls.static import static
from django.contrib import admin
from django.urls import include, path
from drf_spectacular.views import SpectacularAPIView, SpectacularRedocView, SpectacularSwaggerView

from apps.accounts.permissions import AllowAnyInDebugElseCMSAdmin

docs_permissions = [AllowAnyInDebugElseCMSAdmin]

urlpatterns = [
    path(settings.DJANGO_ADMIN_URL, admin.site.urls),
    path("api/schema/", SpectacularAPIView.as_view(permission_classes=docs_permissions), name="schema"),
    path(
        "api/docs/",
        SpectacularSwaggerView.as_view(url_name="schema", permission_classes=docs_permissions),
        name="swagger-ui",
    ),
    path(
        "api/redoc/",
        SpectacularRedocView.as_view(url_name="schema", permission_classes=docs_permissions),
        name="redoc",
    ),
    path("api/v1/auth/", include("apps.accounts.urls")),
    path("api/v1/pages/", include("apps.cms.modules.pages.urls")),
    path("api/v1/news/", include("apps.cms.modules.news.urls")),
    path("api/v1/announcements/", include("apps.cms.modules.announcements.urls")),
    path("api/v1/publications/", include("apps.cms.modules.publications.urls")),
    path("api/v1/services/", include("apps.cms.modules.services.urls")),
    path("api/v1/departments/", include("apps.cms.modules.departments.urls")),
    path("api/v1/media/", include("apps.cms.modules.media.urls")),
    path("api/v1/gallery/", include("apps.cms.modules.gallery.urls")),
    path("api/v1/contact/", include("apps.cms.modules.contact.urls")),
    path("api/v1/social-links/", include("apps.cms.modules.social.urls")),
    path("api/v1/social/links/", include("apps.cms.modules.social.urls")),
    path("api/v1/audit/", include("apps.cms.modules.audit.urls")),
    path("api/v1/", include("apps.cms.urls")),
]

if settings.DEBUG:
    urlpatterns += static(settings.MEDIA_URL, document_root=settings.MEDIA_ROOT)

