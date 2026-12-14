# The Bengal Eye — দ্য বেঙ্গল আই

A Bengali-language news portal with a full newsroom admin panel, built with Next.js 16, React 19, Tailwind CSS 4 and MongoDB.

- **Public site (Bengali):** homepage with hero, latest, trending and category sections, breaking-news ticker, article pages with comments and sharing, category pages with sorting and pagination, search, newsletter sign-up, About/Privacy/Terms, RSS, sitemap.
- **Admin panel:** dashboard, articles (rich-text editor, drafts, scheduling, featured/breaking, SEO, bulk actions), categories, media library, comment moderation, subscribers (CSV export), analytics, users and roles, site settings and profile.
- **REST API** under `/api` used by the admin panel and the public site.

## Quick start

```bash
npm install
cp .env.example .env   # then edit it
npm run dev
```

Open http://localhost:3000. The admin panel is at http://localhost:3000/admin.

### Database

Set `MONGODB_URI` in `.env` to your MongoDB Atlas connection string. On first connection to an empty database the app seeds Bengali demo content and **one admin account, Debesh Das** (`admin@thebengaleye.in`). Every demo post is bylined to him. The password is `SEED_ADMIN_PASSWORD` and defaults to `admin123`. **Set a strong one for UAT and production.** The name and email can be changed with `SEED_ADMIN_NAME` and `SEED_ADMIN_EMAIL`. Add more staff from **Admin → Users**.

If you have no Atlas cluster yet, set `USE_MEMORY_DB=true` and leave `MONGODB_URI` empty. This starts a temporary in-memory MongoDB, and its data is lost when the server stops. It only works in development.

## Scripts

| Command | Purpose |
|---|---|
| `npm run dev` | Development server |
| `npm run build` / `npm start` | Production build / server |
| `npm run lint` | ESLint |
| `npm run typecheck` | Type check |
| `npm run check` | Type check + lint (run before every UAT deploy) |

## Documentation

See `myDocs/` (kept locally, not in git). It holds date-wise work logs, the API reference, the setup guide and the UAT guide.
