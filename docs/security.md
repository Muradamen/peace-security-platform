# Security Controls, RBAC Matrix & CMS Administrator Guide

## 1. Role-Based Access Control (RBAC) Matrix

Permissions are enforced server-side in `apps/api/apps/accounts/permissions.py` and synced to Django Groups in `apps/api/apps/accounts/signals.py`.

| Role | Users & Settings | Pages / Services / Dept | Hero Slider & Stats | News | Announcements & Publications | Social & Contact | Audit Logs |
|---|---|---|---|---|---|---|---|
| **Super Administrator** | Full | Full | Full | Full + Publish | Full + Publish | Full | Read-only |
| **CMS Administrator** | Read | Full | Full | Full + Publish | Full + Publish | Full | No |
| **Editor** | Self profile | Create / Edit (no delete) | Create / Edit | Create / Edit | Create / Edit | Read | No |
| **Publisher** | Self profile | Review / Publish / Archive | Publish | Publish / Archive | Publish / Archive | Read | No |
| **News Officer** | Self profile | Read | Read | Create / Edit / Images / Categories | Read | Read | No |
| **Communication Officer** | Self profile | Read | Read | Read | Create / Edit | Manage | No |
| **Viewer** | Self profile | Read-only | Read-only | Read-only | Read-only | Read-only | No |

## 2. Security Controls

- **Password Hashing**: Argon2 primary hasher (`Argon2PasswordHasher`) with 12-character minimum password policy.
- **JWT + Session Hygiene**: Django SimpleJWT issues short-lived access tokens (30 min) and rotating, blacklisted refresh tokens. The Next.js account client sends Bearer tokens from tab-scoped `sessionStorage`; `X_FRAME_OPTIONS = "DENY"` is enforced.
- **Upload Validation**: Extension allowlists (`.jpg`, `.jpeg`, `.png`, `.webp` for images; `.pdf`, `.doc`, `.docx` for documents), size caps, Pillow image integrity verification + EXIF stripping, and `%PDF-` header verification.
- **XSS & URL Safety**: `validate_safe_url` in Django and `sanitizeUrl` in Next.js (`apps/web/src/lib/api.ts`) reject `javascript:` and `data:` schemes; React/Next.js escapes output safely.
- **CORS & Rate Limiting**: Explicit `CORS_ALLOWED_ORIGINS` allowlist; DRF scoped throttling (`10/hour` on contact submissions, `10/minute` on login/reset) plus honeypot validation.
- **Immutable Audit Trail**: `AuditLog.save()` (updates) and `AuditLog.delete()` raise `PermissionDenied`.

## 3. CMS Administrator Guide

1. Sign in at `/cms-admin/` with an authorized staff account.
2. Review live counts (Published News, Draft News, Pending Announcements, Published Publications, Active Hero Slides, Registered Users) and Recent Administrative Activities on the dashboard home screen.
3. **Hero Slider**: Add `HeroSlide` items with high-resolution images, alt text, optional start/end publication dates, display order, and `en`/`om`/`am` translations.
4. **Publishing Workflow**: Editors create content in `Draft` and submit to `Pending Review`; Publishers review, approve, and set status to `Published` (or set `scheduled_publish_at`).
5. **Verified Statistics**: Only mark a `BureauStatistic` as `is_verified = True` after citing an official `source_reference`.
