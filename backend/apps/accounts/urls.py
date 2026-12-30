from django.urls import include, path
from rest_framework.routers import DefaultRouter

from .views import (
    AuditedTokenObtainPairView,
    AuditedTokenRefreshView,
    ChangePasswordView,
    LogoutView,
    PasswordResetRequestView,
    ProfileView,
    UserManagementViewSet,
)

router = DefaultRouter()
router.register("users", UserManagementViewSet, basename="cms-users")

urlpatterns = [
    path("login/", AuditedTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("refresh/", AuditedTokenRefreshView.as_view(), name="token_refresh"),
    path("logout/", LogoutView.as_view(), name="auth_logout"),
    path("profile/", ProfileView.as_view(), name="auth_profile"),
    path("change-password/", ChangePasswordView.as_view(), name="auth_change_password"),
    path("password-reset/", PasswordResetRequestView.as_view(), name="auth_password_reset"),
    path("", include(router.urls)),
]
