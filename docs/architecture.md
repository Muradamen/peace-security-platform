# System Architecture

## 1. Monorepo Layout & Separation

```text
┌──────────────────────────────┐       HTTPS / JSON        ┌──────────────────────────────┐       ORM        ┌────────────────────┐
│  apps/web/                   │ ────────────────────────► │  apps/api/                   │ ───────────────► │  PostgreSQL 17     │
│  Next.js 16 + React 19 + TS  │ ◄──────────────────────── │  Django 5.2 + DRF (/api/v1/) │ ◄─────────────── │  (SQLite in dev)   │
└──────────────────────────────┘                           └──────────────────────────────┘                  └────────────────────┘
                                                                          │
                                                                          ▼
                                                            Validated Media & PDF Storage
```

- `apps/web/` — Public multilingual Next.js App Router application (`@harari/web`).
- `apps/api/` — Django CMS, REST API, JWT authentication, and 7-role RBAC backend.
- `infra/docker/` — Full-stack Docker Compose definition (`database`, `api`, `web`), included by the root `docker-compose.yml`.
- `docs/` — Architectural, schema, API, installation, and security documentation.

## 2. Frontend Architecture (`apps/web/`)

- **Centralized API Layer**: `apps/web/src/lib/api.ts` reads `NEXT_PUBLIC_API_BASE_URL` and handles timeouts, error states, URL sanitization, and media URL resolution.
- **Account Access**: `apps/web/src/lib/auth.ts` uses the Django REST API's SimpleJWT login, refresh, logout, and profile endpoints.
- **Type Safety**: `apps/web/src/types/cms.ts` defines strict TypeScript interfaces for `/api/v1/` payloads.
- **Multilingual Routing**: `apps/web/src/app/[lang]/` builds and resolves localized routes for `en`, `om`, and `am`. Standalone `/leadership` and `/message-from-head` redirect cleanly to `/en/leadership` and `/en/message-from-head` so all pages share the unified localized layout.
- **Graceful Degradation**: If `NEXT_PUBLIC_API_BASE_URL` is unset or unreachable, optional CMS sections render verified institutional fallbacks or accessible empty/offline states instead of crashing.
- **Runtime Configuration**: Uses `--webpack` on port `3000` for preview compatibility; Docker builds enable `output: "standalone"` via `DOCKER_BUILD=1`.

## 3. Backend Architecture (`apps/api/`)

- `config/` — Split `base.py`, `dev.py`, and `prod.py` settings, root URLs, WSGI/ASGI entrypoints.
- `apps/core/` — Abstract `TimeStampedModel`, `PublishableWorkflowModel`, `MultilingualSEOFields`, file/URL validators, Pillow image optimizer, custom exception formatting, `SiteSetting`.
- `apps/accounts/` — Custom `User` model (`AUTH_USER_MODEL = "accounts.User"`), 7 RBAC roles synced with Django Groups, JWT login/refresh/logout, profile & password endpoints.
- `apps/audit/` — Immutable `AuditLog` capturing authentication attempts, content CRUD, publishing, and user/role changes.
- `apps/cms/` — `HeroSlide`, `BureauStatistic`, unified `GET /api/v1/homepage/`, `GET /api/v1/dashboard/`, and Admin dashboard template.
- `apps/pages/`, `apps/news/`, `apps/announcements/`, `apps/publications/`, `apps/services/`, `apps/departments/`, `apps/media/`, `apps/gallery/`, `apps/contact/`, `apps/social/` — Domain-isolated CMS modules.
- Note: Both `/api/v1/social-links/` and `/api/v1/social/links/` remain mounted for backward compatibility.
