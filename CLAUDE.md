# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project Overview

**The Bengal Eye** is a Bengali/Indian regional news portal built with Next.js 16, React 19, and Tailwind CSS 4. Currently frontend-only with hardcoded mock data (no backend/database yet).

## Commands

- `npm run dev` — start dev server (localhost:3000)
- `npm run build` — production build
- `npm run lint` — run ESLint
- No test framework is configured yet.

## Architecture

### Route Groups

- `src/app/page.tsx` — Homepage (not inside a route group; renders Navbar/Footer directly)
- `src/app/(frontend)/` — Public pages: `/news/[slug]`, `/category/[slug]`, `/search`
- `src/app/(auth)/` — Auth pages: `/login`
- `src/app/admin/` — Admin panel with its own layout (`AdminSidebar`): dashboard, news CRUD, categories, comments

### Data Layer

All data is hardcoded in `src/lib/data.ts` — exported arrays (`newsArticles`, `categories`, `comments`) and helper functions (`getFeaturedArticles`, `getTrendingArticles`, `getArticlesByCategory`, `getArticleBySlug`, etc.). No API routes or database.

### Types

`src/types/index.ts` defines: `Category`, `NewsArticle`, `Comment`, `AdminStats`.

### Styling

- **Tailwind CSS 4** with `@import "tailwindcss"` syntax in `globals.css`
- CSS custom properties for brand colors: `--brand: #C41E3A`, `--brand-dark`, `--brand-light`
- Two fonts loaded via `next/font/google`: Playfair Display (`--font-playfair`, serif/headings) and DM Sans (`--font-dm`, sans/body)
- Custom animations in `globals.css`: `.animate-marquee` (breaking news ticker), `.breaking-badge` (pulse), `.news-card` (hover lift)

### Key Config

- **Next.js 16** with React Compiler enabled (`reactCompiler: true` in `next.config.ts`)
- Remote images allowed from `picsum.photos` and `images.unsplash.com`
- Path alias: `@/*` maps to `./src/*`

### Components

- `src/components/layout/` — Navbar, Footer, BreakingTicker
- `src/components/news/NewsCard.tsx` — Multi-variant card (hero, default, featured, horizontal)
- `src/components/admin/AdminSidebar.tsx` — Admin navigation
