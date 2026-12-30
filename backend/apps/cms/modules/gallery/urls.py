from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import GalleryAlbumViewSet

router = DefaultRouter()
router.register("albums", GalleryAlbumViewSet, basename="gallery-albums-alias")
router.register("", GalleryAlbumViewSet, basename="gallery-albums")

urlpatterns = [
    path("", include(router.urls)),
]
