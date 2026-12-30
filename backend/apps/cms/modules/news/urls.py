from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import NewsArticleViewSet, NewsCategoryViewSet

router = DefaultRouter()
router.register("categories", NewsCategoryViewSet, basename="news-categories")
router.register("", NewsArticleViewSet, basename="news-articles")

urlpatterns = [
    path("", include(router.urls)),
]
