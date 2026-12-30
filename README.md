# Harari Region Peace and Security Bureau — Official Portal & Django CMS Monorepo

Official multilingual government information portal and content management system for the **Harari Region Peace and Security Bureau** (*Harari People's Regional State*).

## Monorepo Structure

```text
harari-peace-security/
├── apps/
│   ├── web/            # Next.js 16.5.3 + React 19.3.1 + TypeScript frontend
│   └── api/            # Django 5.2 + DRF + SimpleJWT + 7-role RBAC backend
├── infra/
│   └── docker/         # Canonical full-stack docker-compose.yml (PostgreSQL + API + Web)
├── docs/               # Architecture, schema, API, installation & security docs
├── docker-compose.yml  # Root Compose entrypoint (includes infra/docker/docker-compose.yml)
└── package.json        # Root npm workspaces delegating frontend scripts to apps/web
```

## Architecture Overview

- **Public Frontend (`apps/web/`)**: Next.js 16 (App Router) + React 19 + TypeScript with CSS Modules, responsive institutional UI, and trilingual support for English (`en`), Afaan Oromoo (`om`), and Amharic (`am`).
- **Backend CMS & REST API (`apps/api/`)**: Python 3.11+ / Django 5.2 + Django REST Framework + PostgreSQL 17 (SQLite in local dev), featuring Argon2id hashing, rotating/blacklisted JWT tokens, 7-role RBAC, workflow approvals, hero slider management, media/PDF validation, and immutable audit logging.
- **Data Flow**: `Next.js Frontend (apps/web) -> /api/v1/ (Django DRF in apps/api) -> PostgreSQL 17`

## Quick Start

### Frontend (`apps/web`, port `3000`)
```bash
npm install
cp apps/web/.env.example apps/web/.env.local
npm run dev
```
Runs at `http://localhost:3000` (with `--webpack` for stable proxy/dev compatibility) and redirects `/` to `/en`. When the Django API is offline, public routes gracefully display verified institutional fallbacks.

### Backend (`apps/api`, port `8000`)
See [`apps/api/README.md`](apps/api/README.md) and [`docs/installation.md`](docs/installation.md) for Python virtual environment setup, migrations, seeding, superuser creation, and RBAC test execution.

### Full-Stack Docker Compose
```bash
cp .env.example .env
# Set POSTGRES_PASSWORD and a 32+ character DJANGO_SECRET_KEY in .env
docker compose up --build
```

## Documentation

- [`docs/architecture.md`](docs/architecture.md) — Monorepo architecture & frontend/backend boundaries
- [`docs/database-schema.md`](docs/database-schema.md) — PostgreSQL ER diagram, models, constraints & indexes
- [`docs/api-documentation.md`](docs/api-documentation.md) — REST API `/api/v1/` endpoints & schemas
- [`docs/installation.md`](docs/installation.md) — Installation, environment, deployment & backup/recovery guide
- [`docs/security.md`](docs/security.md) — Security controls, 7-role RBAC matrix & CMS administrator guide
