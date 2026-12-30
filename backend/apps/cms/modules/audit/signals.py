from django.contrib.auth.signals import user_logged_in, user_logged_out, user_login_failed
from django.dispatch import receiver

from .services import log_audit_event


@receiver(user_logged_in)
def audit_user_login(sender, request, user, **kwargs) -> None:
    log_audit_event(
        user=user,
        action="admin_login_success",
        object_type="accounts.User",
        object_id=str(user.pk),
        object_repr=user.username,
        request=request,
    )


@receiver(user_logged_out)
def audit_user_logout(sender, request, user, **kwargs) -> None:
    if user:
        log_audit_event(
            user=user,
            action="admin_logout",
            object_type="accounts.User",
            object_id=str(user.pk),
            object_repr=user.username,
            request=request,
        )


@receiver(user_login_failed)
def audit_user_login_failed(sender, credentials, request, **kwargs) -> None:
    username = credentials.get("username", "") if isinstance(credentials, dict) else ""
    log_audit_event(
        user=None,
        action="login_failed",
        object_type="accounts.User",
        object_id="",
        object_repr=username,
        details={"attempted_username": username},
        request=request,
    )
