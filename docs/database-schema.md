# Database Schema & Entity Relationships

The backend targets **PostgreSQL** (`django.db.backends.postgresql`).

## Entity-Relationship Diagram

```mermaid
erDiagram
    User ||--o{ AuditLog : triggers
    User ||--o{ NewsArticle : authors
    User ||--o{ Page : authors
    User ||--o{ Announcement : authors
    User ||--o{ Publication : authors
    User ||--o{ MediaAsset : uploads

    NewsCategory ||--o{ NewsArticle : categorizes
    NewsArticle ||--o{ NewsArticleTranslation : translates
    NewsArticle ||--o{ NewsImage : contains
    NewsArticle ||--o{ NewsAttachment : attaches
    NewsArticle }o--o{ NewsTag : tagged_with

    Page ||--o{ PageTranslation : translates
    HeroSlide ||--o{ HeroSlideTranslation : translates
    BureauStatistic ||--o{ BureauStatisticTranslation : translates
    Announcement ||--o{ AnnouncementTranslation : translates
    Publication ||--o{ PublicationTranslation : translates
    InstitutionalService ||--o{ InstitutionalServiceTranslation : translates
    Department ||--o{ DepartmentTranslation : translates
    GalleryAlbum ||--o{ GalleryAlbumTranslation : translates
    GalleryAlbum ||--o{ GalleryPhoto : contains
    MediaCategory ||--o{ MediaAsset : classifies
```

## Key Design Rules

- **Custom User Model**: `accounts.User` extends `AbstractUser` with `role`, `email` (unique), `job_title`, `department_name`, `phone_number`, and `must_change_password`.
- **Multilingual Normalization**: Every translatable entity stores language-independent metadata and workflow state on the parent table and localized fields (`title`, `description`, `body`, `seo_title`, `seo_description`) in a dedicated `*Translation` table constrained by `UniqueConstraint(fields=[parent, "language"])`.
- **Indexes**: Indexed on `status`, `published_at`, `scheduled_publish_at`, `language`, `is_active`, `display_order`, and audit log `(action, created_at)` and `(object_type, object_id)`.
- **Deletion Policies**:
  - `PROTECT` on `author` and `NewsCategory` to prevent accidental orphan records.
  - `CASCADE` on translation and gallery/attachment child tables.
  - `SET_NULL` on `reviewed_by`, `published_by`, and `AuditLog.user` (with `username_snapshot` preserved).
