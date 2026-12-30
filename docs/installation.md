# Installation, Deployment, Backup & Recovery Guide

## 1. Environment Limitations Note

In browser-based Node.js sandboxes where `pip` or Django packages are unavailable, the Next.js frontend compiles and serves safely using graceful CMS fallback states. Run the local backend steps below on a Python 3.11+ host. PostgreSQL is only needed for Docker Compose or production deployment.

## 2. Backend Setup (`apps/api/`, Local Python + SQLite)

Python 3.14 requires Django 5.2.8 or newer; `apps/api/requirements/base.txt` enforces this compatibility.

The development settings use SQLite automatically. The local development database is stored in `apps/api/db.local.sqlite3` and is ignored by Git (an older `apps/api/db.sqlite3` snapshot is preserved for reference and ignored by Git).

1. Configure optional development environment variables:
   ```bash
   cd apps/api
   cp .env.example .env
   # Set DJANGO_SECRET_KEY, CORS_ALLOWED_ORIGINS, and CSRF_TRUSTED_ORIGINS if needed
   ```
2. Install dependencies and run migrations:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r requirements/dev.txt
   python manage.py migrate
   python manage.py seed_cms
   ```
3. Create initial Super Administrator:
   ```bash
   python manage.py createsuperuser
   ```
4. Start Django API & Admin (`http://localhost:8000/cms-admin/`):
   ```bash
   python manage.py runserver 0.0.0.0:8000
   ```
5. Run backend test suite:
   ```bash
   python manage.py test tests
   ```

## 3. Frontend Setup (`apps/web/`, Next.js 16)

1. From repository root:
   ```bash
   npm install
   cp apps/web/.env.example apps/web/.env.local
   # Ensure NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
   npm run dev
   ```
   Starts on `http://localhost:3000` (with `--webpack`).
2. Production build & lint:
   ```bash
   npm run lint
   npm run typecheck
   npm run build
   npm run start
   ```

## 4. Production Deployment (Docker Compose / Gunicorn + HTTPS)

1. Copy `.env.example` to `.env` at the repository root and set `POSTGRES_PASSWORD`, a 32+ character `DJANGO_SECRET_KEY`, and production domain origins (`DJANGO_ALLOWED_HOSTS`, `CORS_ALLOWED_ORIGINS`, `CSRF_TRUSTED_ORIGINS`, `NEXT_PUBLIC_API_BASE_URL`, `NEXT_PUBLIC_SITE_URL`).
2. Build and start the full stack:
   ```bash
   docker compose up --build -d
   ```
   (Canonical definition lives in `infra/docker/docker-compose.yml` using non-root containers: `apps/api/Dockerfile` and `apps/web/Dockerfile`.)
3. Terminate TLS at Nginx / reverse proxy (passing `X-Forwarded-Proto: https`) in front of Gunicorn and the Next.js server, and restrict `/cms-admin/` by VPN/IP allowlist where possible.

## 5. Backup & Recovery

- **Database Backup**:
  ```bash
  pg_dump -U harari_cms_user -Fc harari_peace_cms > backup_$(date +%F).dump
  ```
- **Media Backup**: Archive `apps/api/media/` (or the `django_media` Docker volume) alongside database dumps:
  ```bash
  tar -czf media_$(date +%F).tar.gz apps/api/media
  ```
- **Restore**:
  ```bash
  pg_restore -U harari_cms_user -d harari_peace_cms --clean --if-exists backup_YYYY-MM-DD.dump
  ```
