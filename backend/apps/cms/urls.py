from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    BureauStatisticViewSet,
    CMSDashboardAPIView,
    HeroSlideViewSet,
    HomepageAPIView,
    InstitutionalIdentityAPIView,
    PartnerOrganizationViewSet,
)

router = DefaultRouter()
router.register("hero-slides", HeroSlideViewSet, basename="hero-slides")
router.register("statistics", BureauStatisticViewSet, basename="bureau-statistics")
router.register("partners", PartnerOrganizationViewSet, basename="partners")

urlpatterns = [
    path("homepage/", HomepageAPIView.as_view(), name="homepage-api"),
    path("institutional-identity/", InstitutionalIdentityAPIView.as_view(), name="institutional-identity-api"),
    path("dashboard/", CMSDashboardAPIView.as_view(), name="cms-dashboard-api"),
    path("", include(router.urls)),
]
