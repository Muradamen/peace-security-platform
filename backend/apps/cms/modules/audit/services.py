import threading
from typing import Any, Optional

from .models import AuditLog

_thread_locals = threading.local()


def set_current_request(request) -> None:
    _thread_locals.request = request


def get_current_request():
    return getattr(_thread_locals, "request", None)


def get_client_ip(request) -> Optional[str]:
    if not request:
        return None
    x_forwarded_for = request.META.get("HTTP_X_FORWARDED_FOR")
    if x_forwarded_for:
        return x_forwarded_for.split(",")[0].strip()
    return request.META.get("REMOTE_ADDR")


def log_audit_event(
    *,
    user: Any = None,
    action: str,
    object_type: str,
    object_id: str = "",
    object_repr: str = "",
    details: Optional[dict] = None,
    request: Any = None,
) -> Optional[AuditLog]:
    req = request or get_current_request()
    actor = user if (user is not None and getattr(user, "is_authenticated", False)) else None
    username = getattr(actor, "username", "") if actor else getattr(user, "username", "")
    ua = (req.META.get("HTTP_USER_AGENT", "")[:300]) if req else ""

    return AuditLog.objects.create(
        user=actor,
        username_snapshot=username or "system",
        action=action,
        object_type=object_type,
        object_id=str(object_id)[:64],
        object_repr=str(object_repr)[:255],
        ip_address=get_client_ip(req),
        user_agent=ua,
        details=details or {},
    )
