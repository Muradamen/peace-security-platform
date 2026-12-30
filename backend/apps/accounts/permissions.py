from rest_framework.permissions import BasePermission, SAFE_METHODS

from .models import RoleChoices


class HasCMSRole(BasePermission):
    """Base permission enforcing backend RBAC role checks."""

    allowed_roles: set[str] = set()
    allow_read_for_authenticated: bool = True

    def has_permission(self, request, view) -> bool:
        user = request.user
        if not user or not user.is_authenticated or not user.is_active:
            return False
        if user.is_superuser or user.role == RoleChoices.SUPER_ADMIN:
            return True
        if request.method in SAFE_METHODS and self.allow_read_for_authenticated:
            return True
        return user.role in self.allowed_roles


class IsSuperAdmin(HasCMSRole):
    allow_read_for_authenticated = False
    allowed_roles = {RoleChoices.SUPER_ADMIN}


class IsCMSAdminOrSuperAdmin(HasCMSRole):
    allow_read_for_authenticated = False
    allowed_roles = {RoleChoices.SUPER_ADMIN, RoleChoices.CMS_ADMIN}


class CanManageGeneralContent(HasCMSRole):
    allowed_roles = {
        RoleChoices.SUPER_ADMIN,
        RoleChoices.CMS_ADMIN,
        RoleChoices.EDITOR,
        RoleChoices.PUBLISHER,
    }


class CanManageNews(HasCMSRole):
    allowed_roles = {
        RoleChoices.SUPER_ADMIN,
        RoleChoices.CMS_ADMIN,
        RoleChoices.EDITOR,
        RoleChoices.PUBLISHER,
        RoleChoices.NEWS_OFFICER,
    }


class CanManageCommunications(HasCMSRole):
    allowed_roles = {
        RoleChoices.SUPER_ADMIN,
        RoleChoices.CMS_ADMIN,
        RoleChoices.EDITOR,
        RoleChoices.PUBLISHER,
        RoleChoices.COMM_OFFICER,
    }


class CanPublishContent(HasCMSRole):
    allow_read_for_authenticated = False
    allowed_roles = {
        RoleChoices.SUPER_ADMIN,
        RoleChoices.CMS_ADMIN,
        RoleChoices.PUBLISHER,
    }


class IsCMSStaffReadOnlyOrRole(BasePermission):
    """Allow public GET on published endpoints, require role on mutations."""

    allowed_roles: set[str] = set()

    def has_permission(self, request, view) -> bool:
        if request.method in SAFE_METHODS:
            return True
        user = request.user
        if not user or not user.is_authenticated or not user.is_active:
            return False
        if user.is_superuser or user.role == RoleChoices.SUPER_ADMIN:
            return True
        return user.role in self.allowed_roles


GENERAL_CONTENT_ROLES = {
    RoleChoices.SUPER_ADMIN,
    RoleChoices.CMS_ADMIN,
    RoleChoices.EDITOR,
    RoleChoices.PUBLISHER,
}

NEWS_MANAGEMENT_ROLES = {
    RoleChoices.SUPER_ADMIN,
    RoleChoices.CMS_ADMIN,
    RoleChoices.EDITOR,
    RoleChoices.PUBLISHER,
    RoleChoices.NEWS_OFFICER,
}

COMM_MANAGEMENT_ROLES = {
    RoleChoices.SUPER_ADMIN,
    RoleChoices.CMS_ADMIN,
    RoleChoices.EDITOR,
    RoleChoices.PUBLISHER,
    RoleChoices.COMM_OFFICER,
}

MEDIA_MANAGEMENT_ROLES = NEWS_MANAGEMENT_ROLES | COMM_MANAGEMENT_ROLES


def user_has_any_role(user, allowed_roles: set[str]) -> bool:
    return bool(
        user
        and user.is_authenticated
        and user.is_active
        and (user.is_superuser or user.role in allowed_roles)
    )


class AllowAnyInDebugElseCMSAdmin(BasePermission):
    """Expose API docs only in DEBUG mode; require CMS Admin or Super Admin in production."""

    def has_permission(self, request, view) -> bool:
        from django.conf import settings

        if settings.DEBUG:
            return True
        return user_has_any_role(request.user, {RoleChoices.SUPER_ADMIN, RoleChoices.CMS_ADMIN})


