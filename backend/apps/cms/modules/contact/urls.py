from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    ContactSubmissionViewSet,
    PublicContactInfoView,
    PublicContactSubmitView,
    PublicContactView,
)

router = DefaultRouter()
router.register("submissions", ContactSubmissionViewSet, basename="contact-submissions")

urlpatterns = [
    path("", PublicContactView.as_view(), name="public-contact"),
    path("info/", PublicContactInfoView.as_view(), name="public-contact-info"),
    path("submit/", PublicContactSubmitView.as_view(), name="public-contact-submit"),
    path("", include(router.urls)),
]
