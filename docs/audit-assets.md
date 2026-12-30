# Preserved Duplicate, Unreferenced & Legacy Assets Inventory

During the monorepo restructuring, **no images, media files, lockfiles, or database snapshots were deleted**. This document records them for future review and optional cleanup.

## 1. Duplicate Files in `apps/web/public/` (5 byte-identical hash groups)

| SHA-256 Prefix | Identical Files |
|---|---|
| `4bcc3e07d602` | `apps/web/public/assets/aistudio/929286893_1470013794498235_4362809507513938183_n_4bcc3e07.jpeg`, `apps/web/public/images/929286893_1470013794498235_4362809507513938183_n.jpeg`, `apps/web/public/images/peace_biulding directoreate.jpeg` |
| `47cfa976d34c` | `apps/web/public/assets/aistudio/932529005_1132634862949397_681990908973090333_n_47cfa976.jpg`, `apps/web/public/images/932529005_1132634862949397_681990908973090333_n.jpg` |
| `20793936e6d9` | `apps/web/public/assets/aistudio/935907519_3020416185002536_6139893365142063969_n_20793936.jpeg`, `apps/web/public/images/935907519_3020416185002536_6139893365142063969_n.jpeg` |
| `a5cffc2c7f14` | `apps/web/public/assets/aistudio/islamic_affairs_a5cffc2c.jpg`, `apps/web/public/images/islamic affairs.jpg` |
| `c85e1e1fab56` | `apps/web/public/assets/aistudio/post_c85e1e1f.jpg`, `apps/web/public/images/post.jpg` |

## 2. Unreferenced Files in `apps/web/public/` (25 files)

Preserved in case they are used for future CMS/gallery entries:
- `apps/web/public/assets/aistudio/929286893_1470013794498235_4362809507513938183_n_4bcc3e07.jpeg`
- `apps/web/public/assets/aistudio/932529005_1132634862949397_681990908973090333_n_47cfa976.jpg`
- `apps/web/public/assets/aistudio/935907519_3020416185002536_6139893365142063969_n_20793936.jpeg`
- `apps/web/public/assets/aistudio/post_c85e1e1f.jpg`
- `apps/web/public/images/590722034_1589586548903201_4066316691812120912_n.jpg`
- `apps/web/public/images/913915808_1175702255194689_3609261345209196165_n.jpeg`
- `apps/web/public/images/city of peace.jpeg`
- `apps/web/public/images/city of peace.jpg`
- `apps/web/public/images/getu wayyes.jpeg`
- `apps/web/public/images/harar1.jpeg`
- `apps/web/public/images/islamic affairs.jpg`
- `apps/web/public/images/kamal shmasu.jpg`
- `apps/web/public/images/nasri zakaruya vicehead.jpeg`
- `apps/web/public/images/news/Gemini_Generated_Image_2ap35f2ap35f2ap3.png`
- `apps/web/public/images/news/hero.jpg`
- `apps/web/public/images/ordin bedri presient of harari regioanl state.jpg`
- `apps/web/public/images/peace biulding.jpg`
- `apps/web/public/images/peace_biulding directoreate.jpeg`
- `apps/web/public/images/presdient ordin bedri.jpeg`
- `apps/web/public/images/recognition.jpeg`
- `apps/web/public/images/roza umar vice presdient.jpeg`
- `apps/web/public/images/selam.jpg`
- `apps/web/public/images/tofiq mohammed biro head.jpg`
- `apps/web/public/images/vice presdient.jpeg`
- `apps/web/public/images/with religion laeder.jpg`

## 3. Test & Duplicate Media in `apps/api/media/`

36 uploaded files (3.33 MB, 6 duplicate hash groups), including test-run outputs such as `test.png`, `test_3ytkoy5.png`, `private.png`, `internal.pdf`, and Django-suffixed duplicates (`*_s8agovK.png`, `*_zj6ng42.pdf`). All preserved; future uploads are now ignored by `.gitignore`.

## 4. Legacy / Duplicate Root Files

- `bun.lock` — Coexists with `package-lock.json` (npm workspaces uses `package-lock.json`).
- `apps/api/db.sqlite3` — Older SQLite snapshot preserved; local dev uses `apps/api/db.local.sqlite3` per `config/settings/dev.py`.
- `apps/api/docker-compose.yml` — Preserved for standalone backend runs; full-stack orchestration lives in `infra/docker/docker-compose.yml` (included by root `docker-compose.yml`).
- Duplicate social API routes in `apps/api/config/urls.py`: both `/api/v1/social-links/` and `/api/v1/social/links/` are intentionally kept for backward compatibility.
