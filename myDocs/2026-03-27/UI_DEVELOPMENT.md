# PROTIDIN News Portal — UI Development Documentation

> Complete UI implementation guide for the **PROTIDIN** (প্রতিদিন) news portal, built with Next.js 16 + TypeScript + Tailwind CSS v4.

---

## Website Identity

| Property | Value |
|---|---|
| **Brand Name** | PROTIDIN |
| **Bengali Name** | প্রতিদিন (Every Day) |
| **Tagline** | প্রতিদিনের খবর — Your Daily Source for Bangladesh News |
| **Primary Color** | `#C41E3A` (Deep Crimson Red) |
| **Dark Color** | `#9B1530` (Hover state) |
| **Headline Font** | Playfair Display (Google Fonts serif) |
| **UI Font** | DM Sans (Google Fonts sans-serif) |
| **Body Text Font** | Georgia (system serif, used in articles) |

---

## Screen Map — All Clickable Routes

| Route | File | Description |
|---|---|---|
| `/` | `src/app/page.tsx` | Homepage |
| `/category/politics` | `src/app/(frontend)/category/[slug]/page.tsx` | Politics category |
| `/category/sports` | same | Sports category |
| `/category/technology` | same | Technology category |
| `/category/entertainment` | same | Entertainment category |
| `/category/local-news` | same | Local News category |
| `/news/[slug]` | `src/app/(frontend)/news/[slug]/page.tsx` | Individual article |
| `/search` | `src/app/(frontend)/search/page.tsx` | Search results |
| `/login` | `src/app/(auth)/login/page.tsx` | Login page |
| `/admin` | `src/app/admin/page.tsx` | Admin dashboard |
| `/admin/news` | `src/app/admin/news/page.tsx` | Article list & management |
| `/admin/news/create` | `src/app/admin/news/create/page.tsx` | Create new article |
| `/admin/categories` | `src/app/admin/categories/page.tsx` | Category management |
| `/admin/comments` | `src/app/admin/comments/page.tsx` | Comment moderation |

---

## File Structure

```
src/
├── app/
│   ├── layout.tsx                      # Root: Playfair Display + DM Sans fonts
│   ├── page.tsx                        # Homepage (Server Component)
│   ├── globals.css                     # Tailwind v4 + custom animations
│   ├── (frontend)/
│   │   ├── category/[slug]/page.tsx    # Dynamic category page (Client)
│   │   ├── news/[slug]/page.tsx        # Single article page (Client)
│   │   └── search/page.tsx             # Search page (Client, with Suspense)
│   ├── (auth)/
│   │   └── login/page.tsx              # Login page (Client)
│   └── admin/
│       ├── layout.tsx                  # Admin layout with AdminSidebar
│       ├── page.tsx                    # Dashboard (Client)
│       ├── news/
│       │   ├── page.tsx                # Articles table (Client)
│       │   └── create/page.tsx         # Create article form (Client)
│       ├── categories/page.tsx         # Category CRUD (Client)
│       └── comments/page.tsx           # Comment moderation (Client)
├── components/
│   ├── layout/
│   │   ├── Navbar.tsx                  # 'use client' — mobile menu, search toggle
│   │   ├── Footer.tsx                  # 'use client' — newsletter form
│   │   └── BreakingTicker.tsx          # 'use client' — CSS marquee animation
│   ├── news/
│   │   └── NewsCard.tsx                # 5 variants: default|hero|horizontal|compact|featured
│   └── admin/
│       └── AdminSidebar.tsx            # 'use client' — collapsible, active nav
├── lib/
│   └── data.ts                         # 22 mock articles + utility functions
└── types/
    └── index.ts                        # TypeScript interfaces
```

---

## Design System

### Color Tokens (defined in `globals.css`)

```css
--brand: #C41E3A          /* Main brand red */
--brand-dark: #9B1530     /* Hover state */
--brand-light: #FEF2F2    /* Light tint background */
--dark: #111827            /* Headings, strong text */
--dark-2: #1F2937          /* Navbar strip, dark sections */
--mid: #6B7280             /* Secondary text */
--light: #9CA3AF           /* Placeholders */
--border: #E5E7EB          /* Borders */
--bg: #F9F8F6              /* Warm off-white page background */
--white: #FFFFFF
```

### Category Colors

| Category | Color | Bg Tint |
|---|---|---|
| Politics | `#DC2626` | `#FEF2F2` |
| Sports | `#2563EB` | `#EFF6FF` |
| Technology | `#7C3AED` | `#F5F3FF` |
| Entertainment | `#D97706` | `#FFFBEB` |
| Local News | `#059669` | `#ECFDF5` |

### Typography

```css
/* Headlines (H1, H2 on articles) */
font-family: 'Playfair Display', Georgia, serif;

/* UI (nav, buttons, meta, labels) */
font-family: 'DM Sans', system-ui, sans-serif;

/* Article body text */
font-family: Georgia, 'Times New Roman', serif;
line-height: 1.85;
font-size: 1.05rem;
```

### Animations

```css
/* Breaking News Ticker */
@keyframes marquee {
  0%   { transform: translateX(100%); }
  100% { transform: translateX(-100%); }
}
.animate-marquee { animation: marquee 35s linear infinite; }

/* Breaking badge pulsing */
@keyframes pulse-red {
  0%, 100% { opacity: 1; }
  50%       { opacity: 0.6; }
}
```

---

## Component Documentation

### `Navbar.tsx`
**Type:** Client Component (`'use client'`)

**Features:**
- Top info bar: date, language switcher (EN/বাং), social icons (FB, Twitter, YouTube)
- Logo: PROTIDIN in Playfair Display, with Bengali subtitle
- Desktop nav: Home + all 5 categories
- Mobile hamburger menu with slide-in drawer
- Search toggle reveals inline search bar
- Admin button (top right)
- Category color strip below main nav (desktop only)

**Key state:** `menuOpen`, `searchOpen`, `searchQuery`

---

### `BreakingTicker.tsx`
**Type:** Client Component

**Features:**
- Red background `#C41E3A` strip below navbar
- "BREAKING" label with pulsing red dot
- CSS `animate-marquee` — 35 second scroll, pauses on hover
- Data from `breakingNewsItems[]` in `data.ts`

---

### `NewsCard.tsx`
**Type:** Server Component (no interactivity needed)

**5 variants:**

| Variant | Used In | Layout |
|---|---|---|
| `hero` | Homepage hero, category first article | Full-width image overlay with gradient |
| `default` | Latest news grid, category grid | Image on top, meta below |
| `featured` | Tech/Entertainment first item | 4:3 image, content below |
| `horizontal` | Related sidebar, tech/entertainment subsequent | Small square image left |
| `compact` | Trending list | Number + title only, no image |

---

### `AdminSidebar.tsx`
**Type:** Client Component

**Features:**
- Collapsible (narrow icon-only mode) via toggle button
- Active route highlighting with red left border
- Nav items: Dashboard, All Articles, Add New, Categories, Comments, Users, Analytics, SEO, Settings
- Comment badge (pending count)
- "View Website" external link
- User profile bar at bottom (avatar, name, email, logout)
- Uses `usePathname()` for active state

---

## Page Documentation

### Homepage (`/`)

**Component type:** Server Component

**Layout:**
```
[Navbar]
[Breaking Ticker]
─── Hero Section ───────────────────────────────
[2/3 Main Hero Card]  [1/3 Two Secondary Cards]
─── Ad Banner ──────────────────────────────────
─── Latest News (9 cards) + Trending Sidebar ───
─── Politics Section (4 cards) ─────────────────
─── Sports Section (4 cards) ───────────────────
─── Tech (3 cards) | Entertainment (3 cards) ───
─── Bottom Ad Banner ───────────────────────────
[Footer]
```

**Data sources:** `getFeaturedArticles()`, `getLatestArticles(9)`, `getTrendingArticles(6)`, `getArticlesByCategory()`

---

### Category Page (`/category/[slug]`)

**Component type:** Client Component

**Features:**
- Dynamic color theming based on the category
- Breadcrumb navigation
- Category header with name, description, article count
- Sort dropdown (Latest / Most Viewed / Oldest)
- First article shown as hero, rest as 3-column grid
- Client-side pagination (9 articles per page)
- "Other Categories" section at bottom

---

### Single News Page (`/news/[slug]`)

**Component type:** Client Component

**Layout:**
```
2/3 Article column + 1/3 Sidebar
```

**Article column:**
- Breadcrumb
- Category badge + Breaking badge
- Title (Playfair Display, 4xl)
- Excerpt with left color border
- Author bar (avatar, bio, date, read time, views)
- Featured image (16:9 aspect ratio)
- Social share buttons (Facebook, Twitter/X, WhatsApp, LinkedIn, Telegram)
- Article HTML content (`.article-content` class)
- Tags
- Author bio card
- Comments section (display approved + submission form)

**Sidebar:**
- Trending articles (numbered 01-05)
- Ad placeholder (300×250)
- Related stories

---

### Search Page (`/search`)

**Component type:** Client Component (wrapped in `Suspense`)

**Features:**
- Full-width dark search hero
- Category filter pills showing count per category
- Displays all articles when no query
- Live filtering by category
- "Popular searches" quick-select buttons
- Empty state with category browse links
- Uses `useSearchParams()` for URL query param

---

### Login Page (`/login`)

**Component type:** Client Component

**Features:**
- PROTIDIN brand top bar
- Card with red header, avatar icon
- Email + password fields
- "Forgot password" link
- "Keep me signed in" checkbox
- Loading spinner on submit
- Error message for invalid credentials
- Google + Facebook OAuth buttons (UI only)
- Register link
- Demo credentials box:
  - Email: `admin@protidin.com`
  - Password: `admin123`
- On successful login → redirects to `/admin`

---

### Admin Dashboard (`/admin`)

**Component type:** Client Component

**Features:**
- Stats cards: Total Articles, Today's Views, Pending Comments, Registered Users
- Weekly bar chart (pure CSS, no chart library)
- Category breakdown with progress bars
- Recent articles table (image + title + category + date + views)
- Pending comments approval widget
- Quick action buttons

---

### Admin Articles (`/admin/news`)

**Component type:** Client Component

**Features:**
- Search bar (by title or author)
- Category filter dropdown
- Status filter (Published / Breaking / Featured)
- Bulk selection with checkboxes
- Full table: image, title, slug, category, author, date, views, status, actions
- Action buttons: View, Edit, Delete
- Pagination UI

---

### Create Article (`/admin/news/create`)

**Component type:** Client Component

**Left column (editor):**
- Title input (auto-generates slug on typing)
- Slug field (editable with pencil button)
- Excerpt textarea (300 char limit)
- Rich text toolbar (buttons for Bold, Italic, H2, H3, Quote, Link, Image, List)
- Content textarea (HTML support, shows word count + read time estimate)

**Right column (sidebar):**
- Publish settings: status dropdown (Draft/Published/Scheduled), author, scheduled datetime
- Featured Article toggle (iOS-style switch)
- Breaking News toggle
- Category radio picker (with color dots)
- Featured image upload (with live preview, replace button)
- Tags input (comma-separated, renders pill preview)
- SEO section: Google preview box, meta title (70 char), meta description (160 char)

---

### Admin Categories (`/admin/categories`)

**Component type:** Client Component

**Features:**
- Category cards with color icon, name, article count, description, slug
- Hover reveals Edit/Delete action buttons
- Category stats (bar chart per category)
- Add/Edit form in right panel:
  - Name, slug (auto-generated), description, color picker + preset swatches
  - Live preview of category badge
  - Create / Update / Cancel buttons

---

### Admin Comments (`/admin/comments`)

**Component type:** Client Component

**Features:**
- Stats: Total / Approved / Pending
- "Approve All" batch action
- Filter tabs: All / Pending / Approved
- Search by commenter name or content
- Comment cards showing: avatar, name, email, date, content, linked article
- Pending comments highlighted in amber
- Action buttons: Approve, Reply, Delete, Mark as Spam
- Empty state illustration

---

## Mock Data (`src/lib/data.ts`)

### 22 Articles across 5 categories:

| # | Category | Title (abbreviated) |
|---|---|---|
| 1 | Technology | Bangladesh Digital Economy Summit — $4.1B pledged |
| 2 | Politics | PM unveils Tk 2.5 trillion infrastructure masterplan |
| 3 | Politics | BNP calls for all-party dialogue |
| 4 | Politics | Climate Adaptation Act passed by Parliament |
| 5 | Politics | Budget 2025-26: Tk 8.65 trillion |
| 6 | Sports | Shakib Al Hasan's 10-wicket Test haul |
| 7 | Sports | Dhaka FC wins BPL in penalty shootout |
| 8 | Sports | Archer Sura wins Asian Games gold |
| 9 | Sports | Syed Hasan breaks swimming national record |
| 10 | Technology | NeuralBD AI startup raises $12M Series A |
| 11 | Technology | Digital ID reaches 150 million citizens |
| 12 | Technology | Sylhet Software Tech Park inaugurated |
| 13 | Technology | Mobile internet users cross 100 million |
| 14 | Entertainment | 'Shonar Bangla' crosses Tk 100 crore box office |
| 15 | Entertainment | Nusrat Faria announces 'Ami Bangla' world tour |
| 16 | Entertainment | UNESCO Cultural Festival award won |
| 17 | Entertainment | 'Ekti Nodir Golpo' sets TV viewership record |
| 18 | Local News | Dhaka Metro Rail Phase 3 construction begins |
| 19 | Local News | Chittagong Port sets cargo record — 4.1M TEU |
| 20 | Local News | Sylhet flash floods — 800k displaced |
| 21 | Local News | Padma Bridge hits 3 crore vehicle crossings |
| 22 | Local News | Dhaka air quality improves 31% in 2024 |

### Images
All images sourced from **picsum.photos** (real Unsplash photos, free, no API key):
```
https://picsum.photos/seed/{keyword}/800/450
```
Each seed returns a consistent real photo. Configured in `next.config.ts`:
```typescript
images: {
  remotePatterns: [{ protocol: "https", hostname: "picsum.photos" }]
}
```

### Utility Functions

| Function | Returns |
|---|---|
| `getArticleBySlug(slug)` | Single article or undefined |
| `getArticlesByCategory(slug)` | All articles in category |
| `getFeaturedArticles()` | Articles where `isFeatured: true` |
| `getLatestArticles(n)` | First n articles |
| `getTrendingArticles(n)` | Top n by views |
| `getBreakingArticles()` | Articles where `isBreaking: true` |
| `getRelatedArticles(article, n)` | n articles in same category |
| `searchArticles(query)` | Full-text search on title/excerpt/tags |

---

## How to Run

```bash
# Install dependencies (already done)
npm install

# Start development server
npm run dev
# → http://localhost:3000

# Build for production
npm run build

# Start production server
npm start
```

## Navigation Quick Links

| Page | URL |
|---|---|
| Homepage | http://localhost:3000 |
| Politics | http://localhost:3000/category/politics |
| Sports | http://localhost:3000/category/sports |
| Technology | http://localhost:3000/category/technology |
| Article | http://localhost:3000/news/bangladesh-digital-economy-forum-2025 |
| Search | http://localhost:3000/search?q=cricket |
| Login | http://localhost:3000/login |
| Admin | http://localhost:3000/admin |
| Create Article | http://localhost:3000/admin/news/create |
| Categories | http://localhost:3000/admin/categories |
| Comments | http://localhost:3000/admin/comments |

---

## Next Steps (Backend Integration)

1. Replace `src/lib/data.ts` with real API calls to MongoDB
2. Install `mongoose`, `next-auth`, `cloudinary`
3. Create API routes under `src/app/api/`
4. Add `src/middleware.ts` for admin route protection
5. Set up `.env.local` with MongoDB URI, NextAuth secret, Cloudinary keys
6. See `myDocs/DEVELOPER_GUIDE.md` for full backend implementation guide
