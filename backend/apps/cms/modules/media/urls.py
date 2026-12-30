from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import MediaAssetViewSet

router = DefaultRouter()
router.register("", MediaAssetViewSet, basename="media-assets")

urlpatterns = [
    path("", include(router.urls)),
]
