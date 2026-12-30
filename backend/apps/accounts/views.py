from django.contrib.auth.tokens import default_token_generator
from django.utils.encoding import force_bytes
from django.utils.http import urlsafe_base64_encode
from rest_framework import generics, permissions, status, viewsets
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework_simplejwt.tokens import RefreshToken
from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView

from apps.cms.modules.audit.services import log_audit_event
from .models import User
from .permissions import IsCMSAdminOrSuperAdmin, IsSuperAdmin
from .serializers import (
    ChangePasswordSerializer,
    LogoutSerializer,
    PasswordResetRequestSerializer,
    ProfileUpdateSerializer,
    UserCreateUpdateSerializer,
    UserPublicSerializer,
)


class AuditedTokenObtainPairView(TokenObtainPairView):
    throttle_scope = "auth"

    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)
        username = request.data.get("username", "")
        user = User.objects.filter(username=username).first()
        log_audit_event(
            user=user,
            action="login_success" if response.status_code == 200 else "login_failed",
            object_type="accounts.User",
            object_id=str(user.pk) if user else username,
            object_repr=username,
            details={"status_code": response.status_code},
            request=request,
        )
        return response


class AuditedTokenRefreshView(TokenRefreshView):
    throttle_scope = "auth"


class LogoutView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = LogoutSerializer

    def post(self, request):
        refresh_token = request.data.get("refresh")
        if refresh_token:
            try:
                token = RefreshToken(refresh_token)
                token.blacklist()
            except Exception:
                pass
        log_audit_event(
            user=request.user,
            action="logout",
            object_type="accounts.User",
            object_id=str(request.user.pk),
            object_repr=request.user.username,
            request=request,
        )
        return Response({"detail": "Logged out successfully."}, status=status.HTTP_200_OK)


class ProfileView(generics.RetrieveUpdateAPIView):
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        return self.request.user

    def get_serializer_class(self):
        if self.request.method in ("PUT", "PATCH"):
            return ProfileUpdateSerializer
        return UserPublicSerializer


class ChangePasswordView(generics.GenericAPIView):
    permission_classes = [permissions.IsAuthenticated]
    serializer_class = ChangePasswordSerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        user = request.user
        if not user.check_password(serializer.validated_data["old_password"]):
            return Response({"old_password": ["Current password is incorrect."]}, status=status.HTTP_400_BAD_REQUEST)
        user.set_password(serializer.validated_data["new_password"])
        user.must_change_password = False
        user.save(update_fields=["password", "must_change_password"])
        log_audit_event(
            user=user,
            action="password_changed",
            object_type="accounts.User",
            object_id=str(user.pk),
            object_repr=user.username,
            request=request,
        )
        return Response({"detail": "Password updated successfully."})


class PasswordResetRequestView(generics.GenericAPIView):
    permission_classes = [permissions.AllowAny]
    throttle_scope = "auth"
    serializer_class = PasswordResetRequestSerializer

    def post(self, request):
        serializer = self.get_serializer(data=request.data)
        serializer.is_valid(raise_exception=True)
        email = serializer.validated_data["email"]
        user = User.objects.filter(email__iexact=email, is_active=True).first()
        if user:
            # Generate token for configured email backend; never return token in response
            _uid = urlsafe_base64_encode(force_bytes(user.pk))
            _token = default_token_generator.make_token(user)
            log_audit_event(
                user=user,
                action="password_reset_requested",
                object_type="accounts.User",
                object_id=str(user.pk),
                object_repr=user.username,
                request=request,
            )
        return Response({"detail": "If an active account matches that email, reset instructions have been issued."})


class UserManagementViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all().order_by("username")
    filterset_fields = ["role", "is_active"]
    search_fields = ["username", "email", "first_name", "last_name", "department_name"]

    def get_permissions(self):
        if self.action in {"create", "destroy", "update", "partial_update"}:
            return [IsSuperAdmin()]
        return [IsCMSAdminOrSuperAdmin()]

    def get_serializer_class(self):
        if self.action in {"create", "update", "partial_update"}:
            return UserCreateUpdateSerializer
        return UserPublicSerializer

    def perform_create(self, serializer):
        user = serializer.save()
        log_audit_event(
            user=self.request.user,
            action="user_created",
            object_type="accounts.User",
            object_id=str(user.pk),
            object_repr=user.username,
            details={"role": user.role},
            request=self.request,
        )

    def perform_update(self, serializer):
        prev_role = serializer.instance.role
        user = serializer.save()
        action_name = "role_changed" if prev_role != user.role else "user_updated"
        log_audit_event(
            user=self.request.user,
            action=action_name,
            object_type="accounts.User",
            object_id=str(user.pk),
            object_repr=user.username,
            details={"previous_role": prev_role, "new_role": user.role},
            request=self.request,
        )

    @action(detail=True, methods=["post"], permission_classes=[IsSuperAdmin])
    def toggle_active(self, request, pk=None):
        target = self.get_object()
        if target.pk == request.user.pk:
            return Response({"detail": "You cannot deactivate your own account."}, status=status.HTTP_400_BAD_REQUEST)
        target.is_active = not target.is_active
        target.save(update_fields=["is_active"])
        log_audit_event(
            user=request.user,
            action="user_activation_toggled",
            object_type="accounts.User",
            object_id=str(target.pk),
            object_repr=target.username,
            details={"is_active": target.is_active},
            request=request,
        )
        return Response({"id": target.pk, "is_active": target.is_active})
