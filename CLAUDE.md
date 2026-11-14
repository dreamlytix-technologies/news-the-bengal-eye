# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project Overview

**The Bengal Eye (দ্য বেঙ্গল আই)** is a Bengali-language regional news portal with a full newsroom admin panel.
Next.js 16 (App Router, Turbopack, React Compiler) + React 19 + Tailwind CSS 4, backed by MongoDB via Mongoose.
All public content is in Bengali (`<html lang="bn">`); the admin UI is in English.

Project documentation lives in `myDocs/` in date-named folders (`myDocs/YYYY-MM-DD/`), indexed by `myDocs/README.md`.
Add new docs for each piece of work in a folder for that day.

## Commands

- `npm run dev` — dev server (localhost:3000)
- `npm run build` / `npm start` — production build / serve
- `npm run lint` — ESLint; `npm run typecheck`; `npm run check` (both)
- No test framework is configured.

## Environment

Copy `.env.example` to `.env`. Key variables:
- `MONGODB_URI` (+ optional `MONGODB_DB`) — MongoDB Atlas connection string. Required in production.
- `USE_MEMORY_DB=true` — dev only: starts `mongodb-memory-server` instead (data lost on restart).
- `AUTO_SEED` (default true) — seeds Bengali demo content + staff accounts into an empty DB on first connection.
- `SEED_ADMIN_NAME` / `SEED_ADMIN_EMAIL` / `SEED_ADMIN_PASSWORD` — the single seeded admin (default Debesh Das, admin@thebengaleye.in, `admin123`); every demo post is bylined to him.
- `SITE_ENV` (`development`/`uat`/`production`) — only `production` is indexable; prod builds default to `uat` (noindex). `src/lib/env.ts` validates required vars at start-up via `src/instrumentation.ts`.
- `AUTH_SECRET` — signs the session JWT. `NEXT_PUBLIC_SITE_URL` — canonical/sitemap/RSS base. `UPLOAD_DIR` — media storage (default `./uploads`).

## Next.js 16 specifics used here

- Middleware is `src/proxy.ts` (exports `proxy`): redirects `/admin/*` to `/login?next=` without a session cookie.
- Route handler / page `params` and `searchParams` are Promises; `cookies()` is async.
- Root layout sets `dynamic = "force-dynamic"`, but public DB reads are cached in the Data Cache via `cachedQuery()` (`src/lib/cache.ts`, tag `content`, 60s TTL). Any successful non-GET `/api/admin/*` request calls `invalidateContent()` in the `route()` wrapper, so admin edits show immediately. New public read queries should go through `cachedQuery`; new write paths outside `/api/admin` must call `invalidateContent()`.
- Security headers and `poweredByHeader: false` are set in `next.config.ts`. Error boundaries: `(frontend)/error.tsx` (Bengali), `admin/error.tsx`, `global-error.tsx`.

## Architecture

### Routes
- `src/app/(frontend)/` — public site with shared layout (Navbar, BreakingTicker, Footer): `/`, `/news/[slug]`, `/category/[slug]`, `/search`, `/about`, `/privacy`, `/terms`, custom 404.
- `src/app/(auth)/login` — staff login.
- `src/app/admin/` — admin panel. `layout.tsx` (server) verifies the session and wraps pages in `AdminProvider`. Pages are client components that call the REST API.
- `src/app/api/` — REST API (public, `auth/`, `admin/`). Full reference: `myDocs/2026-11-14/api-reference-2026-11-14.md`.
- `src/app/rss.xml`, `sitemap.ts`, `robots.ts`, `uploads/[...path]` (serves uploaded media).

### Data layer
- `src/models/` — Mongoose models: Category, Article, Comment, User (`passwordHash` is `select: false`), Misc (Subscriber, Media, Setting, DailyStat).
- `src/lib/db.ts` — cached `connectDB()`; memory-server fallback; triggers `seedIfEmpty()`.
- `src/lib/services/` — business logic shared by server components and API routes (`articles.ts`, `site.ts`, `serializers.ts` → DTOs in `src/types`).
  Public article visibility = `status ∈ {published, scheduled}` AND `publishedAt <= now` (`publicFilter()`), so scheduled posts go live automatically.
- `src/lib/api.ts` — `route()` wrapper (connects DB, maps errors to JSON), `requirePermission()`, `readJson`, pagination, rate limit.
- `src/lib/session.ts` (jose JWT in httpOnly cookie `tbe_session`) and `src/lib/permissions.ts` (client-safe role → permission map).
- `src/lib/format.ts` — Bengali digits/dates (`bnDate`, `bnTimeAgo`…), `slugify` (keeps Bengali letters), `readingTime`.
- `src/lib/seed-data.ts` / `seed.ts` — Bengali demo content.

### Roles
admin (everything) · editor (all content + publish, comments, media, subscribers, analytics) · author (own drafts only, cannot publish) · moderator (comments only). Enforced server-side in every admin route; the sidebar hides what a role cannot use.

### Admin UI
- `src/components/admin/ui.tsx` — shared primitives (PageHeader, Button, Modal, ConfirmDialog, Field, Toggle, Badge, SearchInput, StatusBadge…).
- `AdminContext.tsx` — `useAdmin()` (user, `can()`, `toast()`, `refreshCounts()`), `useLoad(loader, deps)` fetch hook.
- `ArticleForm.tsx` (create/edit), `MediaPicker.tsx` (library picker + upload), `RichTextEditor.tsx` (Tiptap, `onPickImage`).
- `src/lib/client-api.ts` — `api()` fetch wrapper (redirects to login on 401), `qs()`.

### Styling
- Tailwind 4 (`@import "tailwindcss"` in `globals.css`); brand colour `--brand: #C41E3A`.
- Fonts: Noto Serif Bengali → `--font-playfair` (headings), Hind Siliguri → `--font-dm` (body). The variable names are kept from the original English fonts.
- Images: optimisable hosts live in `OPTIMIZED_IMAGE_HOSTS` (`src/lib/images.ts`), which feeds `next.config.ts` `remotePatterns`. Every `<Image>` passes `unoptimized={!canOptimize(src)}` so unlisted hosts don't crash. Use `CARD_SIZES` presets from `NewsCard.tsx` for `sizes`; give the page's LCP image `loading="eager"` + `fetchPriority="high"` (not `priority`/`preload`). AVIF/WebP, 30-day cache.
- Uploads (`src/lib/storage.ts`) are processed with `sharp`: EXIF-rotated, max 2000px, metadata stripped, stored as WebP; served from `/uploads/...`.
