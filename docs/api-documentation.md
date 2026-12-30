# REST API Documentation (`/api/v1/`)

Interactive OpenAPI/Swagger documentation is automatically served by `drf-spectacular` at:
- Swagger UI: `GET /api/docs/`
- ReDoc: `GET /api/redoc/`
- OpenAPI JSON/YAML Schema: `GET /api/schema/`

## Public Endpoints (`AllowAny`, Published & Active Only)

| Endpoint | Methods | Query Parameters | Notes |
|---|---|---|---|
| `/api/v1/homepage/` | `GET` | `lang=en\|om\|am` | Aggregated institutional identity, hero slides, about/leadership/peacebuilding/security/community pages, core priorities & digital services, latest news, announcements & upcoming events, verified partners, publications, gallery albums, verified statistics, social links, contact info |
| `/api/v1/institutional-identity/` | `GET` | `lang=en\|om\|am` | Centralized official bureau names (full/short/extended OM), trilingual peace mottos, logo URL, hero/footer motto display flags, taglines, and localized copyright |
| `/api/v1/hero-slides/` | `GET` | `lang` | Active slides within `start_date`/`end_date` window |
| `/api/v1/pages/` & `/api/v1/pages/{slug}/` | `GET` | `lang`, `page_key`, `search` | Published pages with language fallback |
| `/api/v1/news/` & `/api/v1/news/{slug}/` | `GET` | `lang`, `page`, `page_size`, `category__slug`, `search`, `ordering` | Paginated published articles |
| `/api/v1/news/categories/` | `GET` | `lang` | Multilingual news categories |
| `/api/v1/announcements/` | `GET` | `lang`, `category`, `priority`, `is_event`, `search`, `page` | Non-expired published notices & upcoming events |
| `/api/v1/publications/` | `GET` | `lang`, `category`, `search`, `page` | Public published documents & PDFs |
| `/api/v1/services/` | `GET` | `lang`, `service_kind` | Active institutional mandates (`core_priority`) and portal digital services (`digital_service`) |
| `/api/v1/partners/` | `GET` | `lang`, `partner_type` | Verified active institutional partners (`is_verified=True`, `is_active=True`) |
| `/api/v1/departments/` | `GET` | `lang` | Active departments (director info shown only when `director_bio_authorized=True`) |
| `/api/v1/gallery/` | `GET` | `lang`, `category`, `page` | Published albums and photos |
| `/api/v1/social-links/` | `GET` | — | Verified, active social URLs only |
| `/api/v1/contact/` | `GET`, `POST` | `lang` | `GET` returns public office info; `POST` submits inquiry (throttled `10/hour`, honeypot protected) |

## Authenticated Administrative Endpoints (`Authorization: Bearer <access_token>`)

| Endpoint | Methods | Required Role |
|---|---|---|
| `/api/v1/auth/login/` | `POST` | Any active user (returns JWT pair, audited) |
| `/api/v1/auth/refresh/` | `POST` | Refresh token |
| `/api/v1/auth/logout/` | `POST` | Authenticated user (blacklists refresh token) |
| `/api/v1/auth/profile/` | `GET`, `PATCH` | Authenticated user |
| `/api/v1/auth/change-password/` | `POST` | Authenticated user |
| `/api/v1/auth/password-reset/` | `POST` | Public; always returns a non-enumerating response |
| `/api/v1/auth/users/` | `GET`, `POST`, `PATCH`, `DELETE` | `CMS Admin` (read), `Super Admin` (write) |
| `/api/v1/institutional-identity/` | `PATCH`, `PUT` | `Super Admin`, `CMS Admin` (audited) |
| `/api/v1/dashboard/` | `GET` | Any authenticated CMS staff role |
| `/api/v1/news/{slug}/publish/` | `POST` | `Super Admin`, `CMS Admin`, `Publisher` |
| `/api/v1/news/{slug}/archive/` | `POST` | `Super Admin`, `CMS Admin`, `Publisher` |
| `/api/v1/contact/submissions/` | `GET`, `PATCH`, `DELETE` | `Super Admin`, `CMS Admin`, `Editor`, `Publisher`, `Communication Officer` |
| `/api/v1/audit/logs/` | `GET` | `Super Admin` only (immutable, read-only) |

Public self-registration is not enabled. Bureau accounts and RBAC roles are created by authorized administrators through Django.
