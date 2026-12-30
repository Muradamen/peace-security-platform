# Harari Region Peace & Security Bureau — Django CMS Backend

## Local Setup (Python 3.11+ & SQLite)

1. Create and activate a virtual environment:
   ```bash
   python3 -m venv .venv
   source .venv/bin/activate
   pip install -r requirements/dev.txt
   ```
2. Copy `.env.example` to `.env` and configure `DJANGO_SECRET_KEY` if desired. Local development uses SQLite and does not require PostgreSQL credentials.
3. Apply migrations:
   ```bash
   python manage.py migrate
   ```
4. Seed baseline institutional records (services, pages, official Facebook link):
   ```bash
   python manage.py seed_cms
   ```
5. Create a Super Administrator:
   ```bash
   python manage.py createsuperuser
   ```
6. Run the backend API & Django Admin:
   ```bash
   python manage.py runserver 0.0.0.0:8000
   ```
7. Run tests:
   ```bash
   python manage.py test tests
   ```
