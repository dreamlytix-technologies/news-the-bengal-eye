# Setup & Deployment Guide — The Bengal Eye

_Date: 2026-11-14_

## Requirements

- Node.js 20 or newer, and npm.
- A MongoDB Atlas cluster, or the in-memory database for local development only.

## 1. Install

```bash
npm install
cp .env.example .env
```

## 2. Configure `.env`

| Variable | Required | Notes |
|---|---|---|
| `MONGODB_URI` | yes (prod) | The Atlas connection string from **Connect → Drivers**. Allow your server's IP under **Network Access**. |
| `MONGODB_DB` | no | Database name if the URI has none. Defaults to `the-bengal-eye`. |
| `USE_MEMORY_DB` | no | `true` starts a throw-away in-memory MongoDB. Ignored in production. The first start downloads or launches `mongod` and can take up to a minute. |
| `AUTO_SEED` | no | Default `true`. Seeds demo content into an **empty** database only. |
| `SEED_ADMIN_NAME` / `SEED_ADMIN_EMAIL` | no | The single seeded admin. Defaults: `Debesh Das` / `admin@thebengaleye.in`. All demo posts are bylined to this name. |
| `SEED_ADMIN_PASSWORD` | no (warned in prod) | Password for the seeded admin. Default `admin123`; set a strong one for UAT/production. |
| `SITE_ENV` | no | `development` / `uat` / `production`. Only `production` is indexed by search engines. Production builds default to `uat` (robots.txt `Disallow: /` + `noindex` meta). |
| `AUTH_SECRET` | yes (≥ 32 chars in prod) | A long random string. Generate one with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"` |
| `NEXT_PUBLIC_SITE_URL` | yes (prod) | Public URL, used for the sitemap, RSS, canonical and OpenGraph URLs. |
| `UPLOAD_DIR` | no | Where uploaded images are stored. Default `./uploads`. Photos (JPEG/PNG/WebP, up to 10 MB) are auto-rotated, resized to at most 2000px, stripped of metadata and saved as WebP. |

> **Never commit credentials.** `.env*` files and `atlas-credentials.env` are gitignored. Only `.env.example` is committed.

## 3. Run

```bash
npm run dev        # http://localhost:3000
```

On first connection the database is seeded with:
- 5 categories, 30 Bengali articles and sample comments
- 10 subscribers, 8 media items and 14 days of traffic stats
- One admin account, **Debesh Das** — admin@thebengaleye.in (password = `SEED_ADMIN_PASSWORD`). Every demo post, and the media library, is credited to him. Create other staff from **Admin → Users**.

Seeding only runs on an **empty** database. To reseed an existing database with the new data, drop its collections first (or point `MONGODB_URI` at a new database name).

Sign in at `/login`. The admin panel is at `/admin`.

## 4. Production

```bash
npm run build && npm start
```

Checklist:
1. Set `MONGODB_URI`, a strong `AUTH_SECRET` (≥ 32 chars) and `NEXT_PUBLIC_SITE_URL`. The server checks these at start-up (`src/instrumentation.ts` → `src/lib/env.ts`) and refuses to start with a clear message if one is missing. Set `SITE_ENV=production` only on the live site.
2. After the first start, sign in and change the admin password under **My Profile**. To skip the demo data entirely, set `AUTO_SEED=false` before the first start.
3. **Media storage:** uploads are written to the local disk (`UPLOAD_DIR`). On serverless hosts such as Vercel the disk is not persistent. Either deploy to a host with a persistent volume (a VM, Docker or Railway volume), or replace `src/lib/storage.ts` with S3, Cloudinary or similar. Only `saveUpload` and `deleteUpload` need to change.
4. The demo content hot-links photos from `images.unsplash.com` and avatars from `api.dicebear.com`. Replace them with your own via the media library before launch.
5. Images: the optimiser serves AVIF/WebP at the right width per device and caches results for 30 days in `.next/cache/images`; keep that folder on a persistent disk in production. To allow images from a new external host, add it to `OPTIMIZED_IMAGE_HOSTS` in `src/lib/images.ts` (other hosts still display, just unoptimised).
6. Email notification toggles in Settings are stored, but no email provider is wired up yet.

## Troubleshooting

| Symptom | Fix |
|---|---|
| `MONGODB_URI is not set` | Add it to `.env`, or set `USE_MEMORY_DB=true` for local development. |
| `Instance failed to start within …ms` | The in-memory `mongod` is slow on its first start; restart the dev server. |
| Images time out (504) in dev | The image host is unreachable from your network. Check with `curl -I <image url>`. Demo data seeded before 2026-11-14 used `picsum.photos`, which some networks block; reseed or replace those images. Uploaded images are served locally and are not affected. |
| Redirected to `/login` from `/admin` | Your session expired or `AUTH_SECRET` changed; sign in again. |
