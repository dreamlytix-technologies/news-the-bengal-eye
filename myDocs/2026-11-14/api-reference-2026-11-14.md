# API Reference — The Bengal Eye

_Date: 2026-11-14_

Base URL: same origin as the site (e.g. `http://localhost:3000`). All bodies are JSON unless noted.

## Conventions

- **Errors** return `{ "error": "message", "details"?: … }` with a matching HTTP status. The statuses used are:
  - 400: validation
  - 401: not signed in
  - 403: role not allowed
  - 404: not found
  - 409: conflict, e.g. a duplicate slug or deleting the last admin
  - 413/415: upload too large or wrong type
  - 429: rate limited
- **Paginated lists** return `{ items, total, page, limit, totalPages }` and accept `?page=&limit=`.
- **Auth**: `POST /api/auth/login` sets the httpOnly cookie `tbe_session` (a JWT signed with `AUTH_SECRET`). It lasts 7 days, or 28 days with `remember`. Every `/api/admin/*` route checks the cookie and the role's permission on the server.
- **Article visibility (public):** an article is visible when `status` is `published` or `scheduled` and `publishedAt <= now`. A scheduled article therefore appears automatically at its time.
- **IDs**: MongoDB ObjectIds as strings. Public article routes use the **slug**, which may contain Bengali characters and must be URL-encoded.

## Public endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/articles` | List published articles. Query: `category` (slug), `q`, `tag`, `featured=true`, `breaking=true`, `sort=latest\|popular\|oldest`, `page`, `limit` (max 50). |
| GET | `/api/articles/:slug` | `{ article, related, comments }`. Comments are approved only. |
| POST | `/api/articles/:slug/view` | Body `{ referrer? }`. Increments views and records the daily stat and traffic source. Returns `{ views }`. |
| GET | `/api/categories` | All categories with published-article counts. |
| GET | `/api/search` | `?q=&category=&page=&limit=`. Returns the paginated result plus per-category match counts. |
| GET | `/api/comments` | `?article=<id or slug>`. Approved comments. |
| POST | `/api/comments` | `{ article, name, email?, content, website? }`. `website` is a honeypot and must be empty. Rate-limited per IP. Status is `pending` or `approved` depending on the **commentsRequireApproval** setting. Returns `{ id, status }`. |
| POST | `/api/subscribers` | `{ email }`. Newsletter sign-up; re-activates an unsubscribed address. |
| POST | `/api/subscribers/unsubscribe` | `{ email }` |
| GET | `/api/settings` | Public site settings (admin-only fields removed). |
| GET | `/rss.xml`, `/sitemap.xml`, `/robots.txt` | Feeds for readers and search engines. |
| GET | `/uploads/...` | Uploaded media files. |

## Auth endpoints

| Method | Path | Description |
|---|---|---|
| POST | `/api/auth/login` | `{ email, password, remember? }` returns `{ user }` and sets the cookie. Inactive accounts are refused. Limited to 10 attempts per IP per 15 minutes. |
| POST | `/api/auth/logout` | Clears the cookie. |
| GET | `/api/auth/me` | The signed-in user (full profile). |
| PATCH | `/api/auth/me` | `{ name?, phone?, bio?, avatar?, currentPassword?, newPassword? }`. A password change needs the current password; the new one must be at least 8 characters. |

## Admin endpoints

The permission needed for each endpoint is shown in brackets. Roles have these permissions:
- **admin**: all permissions.
- **editor**: articles, publish, categories, comments, media, subscribers, analytics.
- **author**: articles (own drafts only), media.
- **moderator**: comments.

### Articles `[articles]`
| Method | Path | Description |
|---|---|---|
| GET | `/api/admin/articles` | `?q=&category=&status=draft\|published\|scheduled\|breaking\|featured&author=&page=&limit=`. Also returns `authors` for the filter. Authors see only their own articles. |
| POST | `/api/admin/articles` | Create. Body: `title, slug?, category` (slug or id), `excerpt, content` (HTML, sanitised), `image, author, authorBio, tags[], metaTitle, metaDescription, status, scheduledAt, isFeatured, isBreaking`. Authors may only create `draft`. If `slug` is empty it is generated from the title. |
| GET | `/api/admin/articles/:id` | `{ article }` |
| PATCH | `/api/admin/articles/:id` | Partial update with the same fields. Publishing or scheduling needs `[publish]`. Authors can edit only their own drafts. |
| DELETE | `/api/admin/articles/:id` | Deletes the article and its comments. |
| POST | `/api/admin/articles/bulk` | `{ action: delete\|publish\|draft\|feature\|unfeature\|breaking\|unbreaking, ids[] }` returns `{ affected }`. Every action except delete needs `[publish]`. |

### Categories `[categories]` (GET needs `[articles]`)
| Method | Path | Description |
|---|---|---|
| GET | `/api/admin/categories` | All categories with total article counts. |
| POST | `/api/admin/categories` | `{ name, slug?, description?, color?, bgColor?, order? }` |
| PATCH | `/api/admin/categories/:id` | Partial update (also used to reorder via `order`). |
| DELETE | `/api/admin/categories/:id?moveTo=<id>` | Returns 409 with `{ count }` if the category still has articles and no valid `moveTo` is given. |

### Comments `[comments]`
| Method | Path | Description |
|---|---|---|
| GET | `/api/admin/comments` | `?status=pending\|approved\|spam&q=`. Also returns `counts { all, pending, approved, spam }`. |
| PATCH | `/api/admin/comments/:id` | `{ status?, reply? }`. Replying approves the comment and records `repliedBy`. |
| DELETE | `/api/admin/comments/:id` | Deletes the comment. |
| POST | `/api/admin/comments/bulk` | `{ action: approve\|spam\|pending\|delete, ids? , allPending? }` |

### Subscribers `[subscribers]`
| Method | Path | Description |
|---|---|---|
| GET | `/api/admin/subscribers` | `?status=active\|unsubscribed&q=`. Returns `counts`. Add `&format=csv` to download a CSV instead. |
| POST | `/api/admin/subscribers` | `{ email }` |
| PATCH | `/api/admin/subscribers/:id` | `{ status }` |
| DELETE | `/api/admin/subscribers/:id` | Deletes the subscriber. |

### Media `[media]`
| Method | Path | Description |
|---|---|---|
| GET | `/api/admin/media` | `?q=`. Also returns `totalSize`. |
| POST | `/api/admin/media` | `multipart/form-data` with fields `file` (repeatable), `width`, `height` (one per file) and `alt`. Allowed types are JPG, PNG, WEBP, GIF, SVG and ICO, up to 10 MB each. JPG, PNG and WEBP are auto-rotated, resized to at most 2000px, stripped of metadata and stored as WebP; the response gives the stored size, dimensions and type. You can also send JSON `{ url, name?, alt? }` to register an external image. Returns `{ items }`. |
| PATCH | `/api/admin/media/:id` | `{ name?, alt? }` |
| DELETE | `/api/admin/media/:id` | Deletes the record and the stored file. |

### Users `[users]`
| Method | Path | Description |
|---|---|---|
| GET | `/api/admin/users` | `?q=&role=`. Each user includes an article count. |
| POST | `/api/admin/users` | `{ name, email, password (≥8), role, phone?, bio?, avatar? }` |
| PATCH | `/api/admin/users/:id` | `{ name?, email?, role?, status?, phone?, bio?, avatar?, password? }`. You cannot deactivate yourself or demote or deactivate the last active admin. |
| DELETE | `/api/admin/users/:id` | You cannot delete yourself or the last admin. |

### Settings, stats and analytics
| Method | Path | Permission | Description |
|---|---|---|---|
| GET | `/api/admin/settings` | settings | Full settings. |
| PUT | `/api/admin/settings` | settings | Partial update; unknown keys are ignored. Takes effect on the public site immediately. |
| GET | `/api/admin/stats` | any staff | Dashboard counters, recent articles and pending comments. |
| GET | `/api/admin/analytics?days=7\|30` | analytics | Period and previous-period views, daily series, traffic sources, top 10 articles, views by category. |

## Example

```bash
# log in and keep the cookie
curl -c jar.txt -X POST http://localhost:3000/api/auth/login \
  -H 'content-type: application/json' -d '{"email":"admin@thebengaleye.in","password":"admin123"}'

# create a draft (use --data-binary @file.json for Bengali text on Windows shells)
curl -b jar.txt -X POST http://localhost:3000/api/admin/articles \
  -H 'content-type: application/json' --data-binary @article.json
```
