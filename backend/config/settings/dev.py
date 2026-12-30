import os
from .base import *  # noqa: F401, F403

DEBUG = os.environ.get("DJANGO_DEBUG", "True").lower() in ("1", "true", "yes")

if not SECRET_KEY:
    # Development-only ephemeral fallback; production requires DJANGO_SECRET_KEY in environment
    import secrets
    SECRET_KEY = secrets.token_urlsafe(48)

DATABASES = {
    "default": {
        "ENGINE": "django.db.backends.sqlite3",
        "NAME": BASE_DIR / "db.local.sqlite3",
    }
}
