# Professional News Portal — Complete Developer Guide

> Based on the client requirement document. Stack: **Next.js 15 + TypeScript + Tailwind CSS**

---

## Table of Contents

1. [Project Overview](#1-project-overview)
2. [Tech Stack Decision](#2-tech-stack-decision)
3. [Project Structure](#3-project-structure)
4. [Installation & Setup](#4-installation--setup)
5. [Pages & Routing (App Router)](#5-pages--routing-app-router)
6. [Core Features Implementation](#6-core-features-implementation)
   - 6.1 [Homepage](#61-homepage)
   - 6.2 [Category Pages](#62-category-pages)
   - 6.3 [Single News Page](#63-single-news-page)
   - 6.4 [Search Function](#64-search-function)
   - 6.5 [User Auth System](#65-user-auth-system-optional)
7. [Admin Panel](#7-admin-panel)
8. [Database Design](#8-database-design)
9. [API Routes (Backend)](#9-api-routes-backend)
10. [SEO Implementation](#10-seo-implementation)
11. [Performance Optimization](#11-performance-optimization)
12. [Security](#12-security)
13. [Monetization (AdSense)](#13-monetization-adsense)
14. [Google Analytics](#14-google-analytics)
15. [Deployment](#15-deployment)
16. [Timeline Breakdown](#16-timeline-breakdown)
17. [Future Scope Preparation](#17-future-scope-preparation)

---

## 1. Project Overview

Build a **professional news portal** that supports:
- Daily news publishing with breaking news ticker
- Category-based news browsing (Politics, Sports, Technology, Entertainment, Local News)
- SEO-optimized individual news pages
- Admin panel for content management
- Mobile-first responsive UI (80%+ mobile users)
- Bangla + English content support

---

## 2. Tech Stack Decision

We go with **Option B (Custom)** from the requirement doc.

| Layer | Technology | Why |
|---|---|---|
| Frontend | Next.js 15 (App Router) | SSR/SSG = SEO-friendly, fast |
| Styling | Tailwind CSS | Rapid responsive UI |
| Language | TypeScript | Type safety, maintainable |
| Backend | Next.js API Routes | No separate server needed |
| Database | MongoDB (Mongoose) | Flexible schema for news content |
| Auth | NextAuth.js | Easy Login/Signup + OAuth |
| Image | Next.js Image + Cloudinary | Optimized image delivery |
| CMS/Admin | Custom admin panel under `/admin` | Full control |
| Deployment | Vercel | Native Next.js support |

---

## 3. Project Structure

```
news-portal/
├── src/
│   ├── app/
│   │   ├── layout.tsx              # Root layout (navbar, footer)
│   │   ├── page.tsx                # Homepage
│   │   ├── globals.css             # Global Tailwind styles
│   │   ├── (frontend)/
│   │   │   ├── category/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx    # /category/politics etc.
│   │   │   ├── news/
│   │   │   │   └── [slug]/
│   │   │   │       └── page.tsx    # /news/article-slug
│   │   │   └── search/
│   │   │       └── page.tsx        # /search?q=keyword
│   │   ├── (auth)/
│   │   │   ├── login/page.tsx
│   │   │   └── register/page.tsx
│   │   ├── admin/
│   │   │   ├── layout.tsx          # Admin layout (sidebar)
│   │   │   ├── page.tsx            # Dashboard
│   │   │   ├── news/
│   │   │   │   ├── page.tsx        # List all news
│   │   │   │   ├── create/page.tsx # Add new article
│   │   │   │   └── edit/[id]/page.tsx
│   │   │   ├── categories/page.tsx
│   │   │   └── comments/page.tsx
│   │   └── api/
│   │       ├── news/
│   │       │   ├── route.ts        # GET all, POST create
│   │       │   └── [id]/route.ts   # GET one, PUT, DELETE
│   │       ├── categories/route.ts
│   │       ├── search/route.ts
│   │       ├── comments/route.ts
│   │       └── auth/[...nextauth]/route.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── Navbar.tsx
│   │   │   ├── Footer.tsx
│   │   │   └── BreakingNewsTicker.tsx
│   │   ├── news/
│   │   │   ├── NewsCard.tsx        # Thumbnail + title + excerpt
│   │   │   ├── NewsGrid.tsx
│   │   │   ├── FeaturedNews.tsx
│   │   │   ├── TrendingNews.tsx
│   │   │   └── RelatedPosts.tsx
│   │   ├── ads/
│   │   │   └── AdBanner.tsx
│   │   ├── shared/
│   │   │   ├── Pagination.tsx
│   │   │   ├── SearchBar.tsx
│   │   │   ├── SocialShare.tsx
│   │   │   └── CommentSection.tsx
│   │   └── admin/
│   │       ├── Sidebar.tsx
│   │       ├── NewsEditor.tsx      # Rich text editor
│   │       └── ImageUpload.tsx
│   ├── lib/
│   │   ├── mongodb.ts              # DB connection
│   │   ├── cloudinary.ts           # Image upload config
│   │   └── utils.ts                # slug generator, date formatter
│   ├── models/
│   │   ├── News.ts                 # Mongoose schema
│   │   ├── Category.ts
│   │   ├── User.ts
│   │   └── Comment.ts
│   ├── types/
│   │   └── index.ts                # TypeScript interfaces
│   └── middleware.ts               # Auth protection for /admin
├── public/
│   ├── logo.png
│   └── placeholder.jpg
├── .env.local                      # Environment variables
├── next.config.ts
├── tailwind.config.ts
└── package.json
```

---

## 4. Installation & Setup

### Prerequisites
- Node.js >= 18
- npm or yarn
- MongoDB Atlas account (free tier works)
- Cloudinary account (free tier works)

### Step 1 — Project is already initialized
```bash
# Already done. Verify:
npm run dev
# Open http://localhost:3000
```

### Step 2 — Install additional dependencies
```bash
npm install mongoose @auth/mongodb-adapter next-auth@beta
npm install cloudinary react-dropzone
npm install @tiptap/react @tiptap/starter-kit   # Rich text editor
npm install react-helmet-async                   # Extra SEO
npm install date-fns                             # Date formatting
npm install react-share                          # Social share buttons
```

### Step 3 — Environment Variables
Create `.env.local` at the root:

```env
# MongoDB
MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mongodb.net/news-portal

# NextAuth
NEXTAUTH_SECRET=your-random-secret-key-here
NEXTAUTH_URL=http://localhost:3000

# Cloudinary
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Google Analytics
NEXT_PUBLIC_GA_ID=G-XXXXXXXXXX
```

### Step 4 — MongoDB Connection (`src/lib/mongodb.ts`)
```typescript
import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI!;

let cached = global.mongoose;
if (!cached) cached = global.mongoose = { conn: null, promise: null };

export async function connectDB() {
  if (cached.conn) return cached.conn;
  if (!cached.promise) {
    cached.promise = mongoose.connect(MONGODB_URI).then((m) => m);
  }
  cached.conn = await cached.promise;
  return cached.conn;
}
```

---

## 5. Pages & Routing (App Router)

Next.js App Router uses **file-based routing**. Every `page.tsx` inside `app/` becomes a route.

| URL | File | Type |
|---|---|---|
| `/` | `app/page.tsx` | Homepage (SSR) |
| `/category/politics` | `app/(frontend)/category/[slug]/page.tsx` | Dynamic (SSG) |
| `/news/article-slug` | `app/(frontend)/news/[slug]/page.tsx` | Dynamic (SSR/ISR) |
| `/search?q=...` | `app/(frontend)/search/page.tsx` | Client component |
| `/login` | `app/(auth)/login/page.tsx` | Client component |
| `/admin` | `app/admin/page.tsx` | Protected (middleware) |
| `/api/news` | `app/api/news/route.ts` | API endpoint |

### Route Groups
- `(frontend)` — groups public-facing pages, no URL impact
- `(auth)` — groups auth pages, no URL impact
- `admin` — this IS in the URL: `/admin/...`

---

## 6. Core Features Implementation

### 6.1 Homepage

**File:** `src/app/page.tsx`

This page fetches data server-side for SEO. It renders:

```
[Navbar]
[Breaking News Ticker]          ← scrolling marquee
[Featured/Hero Article]         ← large image + title
[Latest News Grid]              ← 6-9 cards
[Category Blocks]               ← Politics | Sports | Tech sections
[Trending Sidebar]              ← top 5 most viewed
[Ad Banner]                     ← AdSense slot
[Footer]
```

**Data fetching strategy:**
```typescript
// app/page.tsx — Server Component
export default async function HomePage() {
  const [featured, latest, trending] = await Promise.all([
    fetch('/api/news?featured=true&limit=1'),
    fetch('/api/news?limit=9&sort=latest'),
    fetch('/api/news?sort=trending&limit=5'),
  ]);
  // pass as props to components
}
```

**Breaking News Ticker:**
```typescript
// Infinite horizontal scroll using CSS animation
// Tailwind: animate-marquee (custom keyframe in tailwind.config.ts)
<div className="overflow-hidden bg-red-600 text-white py-2">
  <div className="animate-marquee whitespace-nowrap">
    {breakingNews.map((item) => (
      <span key={item._id} className="mx-8">• {item.title}</span>
    ))}
  </div>
</div>
```

Add to `tailwind.config.ts`:
```typescript
extend: {
  animation: { marquee: 'marquee 30s linear infinite' },
  keyframes: {
    marquee: { '0%': { transform: 'translateX(100%)' }, '100%': { transform: 'translateX(-100%)' } }
  }
}
```

---

### 6.2 Category Pages

**File:** `src/app/(frontend)/category/[slug]/page.tsx`

Each category page has:
- Header with category name
- Grid of `NewsCard` components (thumbnail + title + short description)
- Pagination at the bottom

```typescript
// Generate static paths at build time for all categories
export async function generateStaticParams() {
  const categories = ['politics', 'sports', 'technology', 'entertainment', 'local-news'];
  return categories.map((slug) => ({ slug }));
}

// Revalidate every 60 seconds (ISR)
export const revalidate = 60;

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: { slug: string };
  searchParams: { page?: string };
}) {
  const page = Number(searchParams.page) || 1;
  const res = await fetch(`/api/news?category=${params.slug}&page=${page}&limit=12`);
  const { news, total } = await res.json();
  // render NewsGrid + Pagination
}
```

**Pagination logic:**
```typescript
// components/shared/Pagination.tsx
// Use searchParams to track current page
// Build links: ?page=1, ?page=2 etc.
// Tailwind styled prev/next + numbered buttons
```

---

### 6.3 Single News Page

**File:** `src/app/(frontend)/news/[slug]/page.tsx`

Layout:
```
[Category breadcrumb]
[Title — H1]
[Author name | Date | Read time]
[Featured Image — priority loading]
[Article Body — rendered HTML or rich text]
[Social Share Buttons]
[Tags]
[Related Posts — 3 cards]
[Comment Section]
```

**Key implementation points:**

**generateMetadata (SEO):**
```typescript
export async function generateMetadata({ params }: { params: { slug: string } }) {
  const news = await getNewsBySlug(params.slug);
  return {
    title: news.metaTitle || news.title,
    description: news.metaDescription || news.excerpt,
    openGraph: {
      title: news.title,
      description: news.excerpt,
      images: [{ url: news.featuredImage }],
      type: 'article',
      publishedTime: news.publishedAt,
      authors: [news.author],
    },
    twitter: { card: 'summary_large_image' },
  };
}
```

**Schema Markup (NewsArticle):**
```typescript
// Add JSON-LD inside the page component
const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'NewsArticle',
  headline: news.title,
  image: [news.featuredImage],
  datePublished: news.publishedAt,
  dateModified: news.updatedAt,
  author: [{ '@type': 'Person', name: news.author }],
};
// <script type="application/ld+json">{JSON.stringify(jsonLd)}</script>
```

**Social Share (using `react-share`):**
```typescript
import { FacebookShareButton, TwitterShareButton, WhatsappShareButton } from 'react-share';
```

**Comment System:**
```typescript
// Store comments in MongoDB
// POST /api/comments — create comment
// GET /api/comments?newsId=xxx — fetch for article
// Show form only to logged-in users (NextAuth session)
// Admin can delete via admin panel
```

---

### 6.4 Search Function

**File:** `src/app/(frontend)/search/page.tsx`

```typescript
// Client component — reads URL searchParams
'use client';
// On form submit: router.push('/search?q=' + query)
// Fetch from /api/search?q=keyword
```

**API Route (`src/app/api/search/route.ts`):**
```typescript
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const q = searchParams.get('q');
  await connectDB();
  const results = await News.find(
    { $text: { $search: q! } },
    { score: { $meta: 'textScore' } }
  ).sort({ score: { $meta: 'textScore' } }).limit(20);
  return Response.json(results);
}
```

**MongoDB text index (add to News model):**
```typescript
NewsSchema.index({ title: 'text', content: 'text', tags: 'text' });
```

---

### 6.5 User Auth System (Optional)

Using **NextAuth.js v5 (Beta)**:

```typescript
// src/auth.ts
import NextAuth from 'next-auth';
import Credentials from 'next-auth/providers/credentials';
import Google from 'next-auth/providers/google';

export const { handlers, auth, signIn, signOut } = NextAuth({
  providers: [
    Google({ clientId: process.env.GOOGLE_ID, clientSecret: process.env.GOOGLE_SECRET }),
    Credentials({
      credentials: { email: {}, password: {} },
      async authorize(credentials) {
        // verify against DB
      }
    }),
  ],
});
```

**Protect Admin routes (`src/middleware.ts`):**
```typescript
import { auth } from './auth';

export default auth((req) => {
  const isAdminRoute = req.nextUrl.pathname.startsWith('/admin');
  if (isAdminRoute && (!req.auth || req.auth.user?.role !== 'admin')) {
    return Response.redirect(new URL('/login', req.url));
  }
});

export const config = { matcher: ['/admin/:path*'] };
```

---

## 7. Admin Panel

**Route:** `/admin` — protected by middleware (role = admin)

### Pages:

| Page | Purpose |
|---|---|
| `/admin` | Dashboard — stats: total articles, today's views |
| `/admin/news` | Table list of all articles with edit/delete buttons |
| `/admin/news/create` | Create article form |
| `/admin/news/edit/[id]` | Edit article form |
| `/admin/categories` | Add/edit/delete categories |
| `/admin/comments` | View + moderate comments |

### News Editor Form Fields:
```
Title                → input (auto-generates slug)
Slug                 → editable input
Category             → dropdown
Tags                 → comma-separated input
Featured Image       → image upload (Cloudinary)
Excerpt              → textarea (150 chars, for SEO description)
Content              → TipTap rich text editor (bold, italic, h2, h3, image, link)
Meta Title           → input (SEO)
Meta Description     → textarea (SEO)
Status               → select: Draft | Published | Scheduled
Scheduled At         → datetime-input (if Scheduled)
Is Featured?         → checkbox
Is Breaking News?    → checkbox
```

### Image Upload Flow:
```
User selects image
→ POST /api/upload (API route)
→ Upload to Cloudinary via SDK
→ Return { url, publicId }
→ Store URL in News document
```

```typescript
// src/app/api/upload/route.ts
import { v2 as cloudinary } from 'cloudinary';

export async function POST(req: Request) {
  const formData = await req.formData();
  const file = formData.get('file') as File;
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const result = await new Promise((resolve, reject) => {
    cloudinary.uploader.upload_stream({ folder: 'news-portal' }, (err, res) => {
      if (err) reject(err);
      else resolve(res);
    }).end(buffer);
  });

  return Response.json(result);
}
```

---

## 8. Database Design

### News Schema (`src/models/News.ts`)
```typescript
const NewsSchema = new Schema({
  title:           { type: String, required: true },
  slug:            { type: String, required: true, unique: true },
  excerpt:         { type: String, required: true, maxlength: 300 },
  content:         { type: String, required: true },  // HTML string
  featuredImage:   { type: String, required: true },  // Cloudinary URL
  category:        { type: Schema.Types.ObjectId, ref: 'Category', required: true },
  author:          { type: String, required: true },
  tags:            [String],
  status:          { type: String, enum: ['draft', 'published', 'scheduled'], default: 'draft' },
  scheduledAt:     Date,
  isFeatured:      { type: Boolean, default: false },
  isBreaking:      { type: Boolean, default: false },
  views:           { type: Number, default: 0 },
  metaTitle:       String,
  metaDescription: String,
  publishedAt:     Date,
}, { timestamps: true });

NewsSchema.index({ title: 'text', content: 'text', tags: 'text' });
NewsSchema.index({ slug: 1 });
NewsSchema.index({ category: 1, publishedAt: -1 });
```

### Category Schema (`src/models/Category.ts`)
```typescript
const CategorySchema = new Schema({
  name:  { type: String, required: true },
  slug:  { type: String, required: true, unique: true },
  color: String,  // for UI badge color
});
```

### Comment Schema (`src/models/Comment.ts`)
```typescript
const CommentSchema = new Schema({
  newsId:    { type: Schema.Types.ObjectId, ref: 'News', required: true },
  userId:    { type: Schema.Types.ObjectId, ref: 'User' },
  name:      String,  // for guest comments
  email:     String,
  content:   { type: String, required: true },
  isApproved:{ type: Boolean, default: false },
}, { timestamps: true });
```

---

## 9. API Routes (Backend)

### News API (`/api/news`)

```typescript
// GET /api/news — supports query params:
// ?category=politics&page=1&limit=12&sort=latest|trending&featured=true
export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const category = searchParams.get('category');
  const page = Number(searchParams.get('page')) || 1;
  const limit = Number(searchParams.get('limit')) || 12;
  const sort = searchParams.get('sort') === 'trending' ? { views: -1 } : { publishedAt: -1 };

  await connectDB();
  const query: any = { status: 'published' };
  if (category) {
    const cat = await Category.findOne({ slug: category });
    if (cat) query.category = cat._id;
  }
  if (searchParams.get('featured') === 'true') query.isFeatured = true;

  const [news, total] = await Promise.all([
    News.find(query).sort(sort).skip((page - 1) * limit).limit(limit).populate('category'),
    News.countDocuments(query),
  ]);

  return Response.json({ news, total, page, totalPages: Math.ceil(total / limit) });
}

// POST /api/news — create (admin only)
export async function POST(request: Request) {
  // validate session, check role === 'admin'
  // save to DB
}
```

---

## 10. SEO Implementation

### Per-page Metadata
```typescript
// Every page.tsx exports generateMetadata()
export async function generateMetadata({ params }) {
  // fetch data, return title + description + og tags
}
```

### Sitemap (`src/app/sitemap.ts`)
```typescript
export default async function sitemap() {
  const news = await getAllPublishedNews();
  const categories = await getAllCategories();

  return [
    { url: 'https://yourdomain.com', lastModified: new Date() },
    ...categories.map((c) => ({
      url: `https://yourdomain.com/category/${c.slug}`,
      lastModified: new Date(),
    })),
    ...news.map((n) => ({
      url: `https://yourdomain.com/news/${n.slug}`,
      lastModified: n.updatedAt,
      changeFrequency: 'daily' as const,
      priority: 0.8,
    })),
  ];
}
```
This auto-generates `/sitemap.xml` — no extra package needed.

### Robots.txt (`src/app/robots.ts`)
```typescript
export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: '/admin/' },
    sitemap: 'https://yourdomain.com/sitemap.xml',
  };
}
```

### Schema Markup
- Add `NewsArticle` JSON-LD on every single news page (see Section 6.3)
- Add `WebSite` + `SearchAction` JSON-LD on homepage for Google Sitelinks Search

### SEO-Friendly URLs
- Slugs from titles: `"PM visits Dhaka" → "pm-visits-dhaka"`
- All lowercase, hyphens only, no special chars
- `src/lib/utils.ts`:
```typescript
export function generateSlug(title: string): string {
  return title.toLowerCase().replace(/[^a-z0-9\s-]/g, '').replace(/\s+/g, '-').trim();
}
```

---

## 11. Performance Optimization

### Next.js Image Component
```typescript
import Image from 'next/image';
// Always use this instead of <img>
<Image src={news.featuredImage} alt={news.title} width={800} height={450} priority={isAboveFold} />
```

Add Cloudinary domain to `next.config.ts`:
```typescript
images: {
  remotePatterns: [{ protocol: 'https', hostname: 'res.cloudinary.com' }],
}
```

### ISR (Incremental Static Regeneration)
```typescript
// On category pages and news pages:
export const revalidate = 60; // refresh cache every 60 seconds
```

### Code Splitting
- Next.js automatically splits per page
- Use `dynamic()` for heavy components like the rich text editor:
```typescript
const NewsEditor = dynamic(() => import('@/components/admin/NewsEditor'), { ssr: false });
```

### Loading State
```typescript
// app/(frontend)/category/[slug]/loading.tsx
// Shows skeleton UI while data loads
export default function Loading() {
  return <div className="animate-pulse">...</div>;
}
```

### Target: < 3 second load
- Use Vercel CDN for static assets
- Enable Cloudinary auto-format + quality for images
- Minimize third-party scripts (load AdSense async)

---

## 12. Security

### Input Validation
- Sanitize article content (HTML) using `dompurify` or `sanitize-html` before storing:
```bash
npm install sanitize-html @types/sanitize-html
```
```typescript
import sanitizeHtml from 'sanitize-html';
const safeContent = sanitizeHtml(rawContent, { allowedTags: sanitizeHtml.defaults.allowedTags });
```

### API Protection
- All write APIs (`POST`, `PUT`, `DELETE`) check for admin session:
```typescript
const session = await auth();
if (!session || session.user?.role !== 'admin') {
  return new Response('Unauthorized', { status: 401 });
}
```

### Rate Limiting
- Install `@upstash/ratelimit` or use Vercel's built-in rate limiting for API routes
- Particularly important for comment submission and search

### Anti-spam Comments
- Require email verification or use Cloudflare Turnstile (free CAPTCHA):
```bash
npm install @marsidev/react-turnstile
```

### HTTPS
- Vercel provides free SSL automatically
- All URLs should be HTTPS in production

### Environment Variables
- Never commit `.env.local` to git
- Add to `.gitignore` (already done by create-next-app)

---

## 13. Monetization (AdSense)

### Setup
1. Apply for Google AdSense account
2. Get Publisher ID (`pub-XXXXXXXXXXXXXXXX`)
3. Add the AdSense script to `layout.tsx`:

```typescript
// src/app/layout.tsx
<Script
  async
  src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${process.env.NEXT_PUBLIC_ADSENSE_ID}`}
  crossOrigin="anonymous"
  strategy="afterInteractive"
/>
```

### AdBanner Component (`src/components/ads/AdBanner.tsx`)
```typescript
'use client';
import { useEffect } from 'react';

export default function AdBanner({ adSlot }: { adSlot: string }) {
  useEffect(() => {
    try { (window.adsbygoogle = window.adsbygoogle || []).push({}); } catch {}
  }, []);

  return (
    <ins
      className="adsbygoogle block"
      data-ad-client={process.env.NEXT_PUBLIC_ADSENSE_ID}
      data-ad-slot={adSlot}
      data-ad-format="auto"
      data-full-width-responsive="true"
    />
  );
}
```

### Ad Placement Locations
- Below breaking news ticker (homepage)
- Sidebar on category pages
- Middle of single article (after 3rd paragraph)
- Footer banner

---

## 14. Google Analytics

```bash
npm install @next/third-parties
```

```typescript
// src/app/layout.tsx
import { GoogleAnalytics } from '@next/third-parties/google';

export default function RootLayout({ children }) {
  return (
    <html>
      <body>{children}</body>
      <GoogleAnalytics gaId={process.env.NEXT_PUBLIC_GA_ID!} />
    </html>
  );
}
```

This is optimized for Core Web Vitals (uses Partytown under the hood).

---

## 15. Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel login
vercel
```

Or connect GitHub repo to Vercel dashboard for auto-deploy on every push.

**Environment Variables on Vercel:**
- Go to Project Settings → Environment Variables
- Add all variables from `.env.local`

**Custom Domain + SSL:**
- Go to Vercel Project → Domains → Add your domain
- Update DNS records at your registrar
- SSL certificate is auto-provisioned

### Pre-launch Checklist
- [ ] All `.env` variables set in Vercel
- [ ] MongoDB Atlas IP whitelist set to `0.0.0.0/0` (or Vercel IPs)
- [ ] Cloudinary credentials working
- [ ] Test all pages on mobile (Chrome DevTools)
- [ ] Run Lighthouse audit — target score > 90
- [ ] Submit sitemap to Google Search Console
- [ ] Verify Google Analytics is tracking
- [ ] Test AdSense display

---

## 16. Timeline Breakdown

| Phase | Tasks | Duration |
|---|---|---|
| **Design** | Wireframes, Tailwind component library, color palette | 5–7 days |
| **Backend** | DB models, API routes, auth, image upload | 4–5 days |
| **Frontend Core** | Homepage, category pages, single news page | 5–7 days |
| **Admin Panel** | Dashboard, news CRUD, editor, comment management | 4–5 days |
| **SEO + Analytics** | Metadata, schema, sitemap, robots, GA | 2 days |
| **Testing + Polish** | Mobile testing, Lighthouse, bug fixes | 3–5 days |
| **Deployment** | Vercel setup, domain, DNS, SSL | 1 day |
| **Total** | | **~24–30 days** |

---

## 17. Future Scope Preparation

Plan for these now so refactoring is minimal later:

### Multi-language Support
- Use `next-intl` package from day 1:
```bash
npm install next-intl
```
- Store Bangla/English content as parallel fields in DB:
```typescript
title: { en: String, bn: String }
content: { en: String, bn: String }
```

### Push Notifications
- Use **web-push** + Service Worker, or Firebase Cloud Messaging (FCM)
- Add subscription endpoint: `POST /api/subscribe`

### Mobile App
- Expose clean REST API (`/api/...`) — already done
- React Native app can consume the same endpoints
- Or use Expo with the same API

### Live TV / Video Section
- Add `isVideo: Boolean` field to News model
- Store video URL (YouTube embed or Cloudinary video)
- Create `/video` category page

---

## Quick Reference Commands

```bash
# Start development
npm run dev

# Build for production
npm run build

# Start production server
npm start

# Lint
npm run lint

# Type check
npx tsc --noEmit
```

---

> **Note:** Keep code clean and modular. Each component should have one responsibility. Every new feature goes into its own component file. Admin panel and public frontend are completely separated in routing.
