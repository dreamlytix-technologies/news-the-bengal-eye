import Link from "next/link";
import Image from "next/image";
import { canOptimize } from "@/lib/images";
import type { NewsArticle } from "@/types";
import { bnDate } from "@/lib/format";

/**
 * `sizes` presets matching the real rendered widths. The site container is max-w-7xl
 * (1280px − 32px padding ≈ 1248px), so every preset is capped in px for wide screens;
 * otherwise the browser would pick images sized for the whole viewport.
 *
 * On phones (< 640px) full-width images are declared as 67vw instead of 100vw. Browsers
 * multiply the slot by the device pixel ratio, so this caps 3× phones at ~2× density —
 * visually identical for photos, but roughly half the bytes on mobile data.
 */
const PHONE = "(max-width: 639px) 67vw";
export const CARD_SIZES = {
  /** Main homepage hero / article lead: 2/3 of the container from lg. */
  heroMain: `${PHONE}, (max-width: 1023px) 100vw, (max-width: 1280px) 66vw, 830px`,
  /** Secondary homepage hero: 1/3 of the container from lg. */
  heroSide: `${PHONE}, (max-width: 1023px) 100vw, (max-width: 1280px) 33vw, 410px`,
  /** Full-width hero (category page). */
  heroFull: `${PHONE}, (max-width: 1280px) 100vw, 1250px`,
  /** 3-column grid across the full container. */
  grid3: `${PHONE}, (max-width: 1023px) 50vw, (max-width: 1280px) 33vw, 400px`,
  /** 4-column grid, or 3 columns inside a 3/4-width column. */
  grid4: `${PHONE}, (max-width: 1023px) 50vw, (max-width: 1280px) 25vw, 300px`,
  /** Half-width column. */
  half: `${PHONE}, (max-width: 1023px) 100vw, (max-width: 1280px) 50vw, 610px`,
} as const;

interface NewsCardProps {
  article: NewsArticle;
  variant?: "default" | "horizontal" | "hero" | "compact" | "featured";
  /** Override the responsive `sizes` hint (see CARD_SIZES). */
  sizes?: string;
  /** Mark as the page's LCP image: fetched with high priority (use for one image per page). */
  preload?: boolean;
}

const formatDate = bnDate;

export default function NewsCard({ article, variant = "default", sizes, preload = false }: NewsCardProps) {
  if (variant === "hero") {
    return (
      <Link href={`/news/${article.slug}`} className="group block relative overflow-hidden rounded-xl news-card">
        <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-gray-200">
          <Image
            src={article.image}
            unoptimized={!canOptimize(article.image)}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            // Heroes sit above the fold: never lazy-load them (React also emits a <link rel=preload>
            // for eager images). The page's LCP image is fetched with high priority. Per the
            // Next 16 docs, `preload` must not be combined with loading/fetchPriority.
            loading="eager"
            fetchPriority={preload ? "high" : "auto"}
            sizes={sizes ?? CARD_SIZES.heroMain}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          {article.isBreaking && (
            <div className="absolute top-4 left-4 bg-[#C41E3A] text-white text-xs font-bold px-2.5 py-1 rounded breaking-badge">
              ব্রেকিং
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h2
              className="mt-3 text-lg sm:text-xl lg:text-2xl font-bold text-white leading-tight line-clamp-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {article.title}
            </h2>
            <p className="mt-2 text-gray-300 text-sm line-clamp-2 hidden sm:block">{article.excerpt}</p>
            <div className="mt-3 flex items-center gap-3 text-xs text-gray-400">
              <span>{article.author}</span>
              <span>·</span>
              <span>{formatDate(article.date)}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  if (variant === "horizontal") {
    return (
      <Link
        href={`/news/${article.slug}`}
        className="group flex gap-4 p-3 rounded-lg hover:bg-white transition-colors news-card"
      >
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
          <Image
            src={article.image}
            unoptimized={!canOptimize(article.image)}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes={sizes ?? "96px"}
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className="mt-1 text-sm font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-[#C41E3A] transition-colors"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {article.title}
          </h3>
          <p className="mt-1 text-xs text-gray-500 line-clamp-2">{article.excerpt}</p>
          <p className="mt-1 text-xs text-gray-400">{formatDate(article.date)}</p>
        </div>
      </Link>
    );
  }

  if (variant === "compact") {
    return (
      <Link
        href={`/news/${article.slug}`}
        className="group flex items-start gap-3 py-3 border-b border-gray-100 last:border-0 hover:pl-1 transition-all"
      >
        <span
          className="text-lg font-black mt-0.5 flex-shrink-0"
          style={{ color: article.category.color, fontFamily: "var(--font-playfair)" }}
        >
          •
        </span>
        <div>
          <h4
            className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug group-hover:text-[#C41E3A] transition-colors"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {article.title}
          </h4>
          <p className="text-xs text-gray-500 mt-1">
            {formatDate(article.date)}
          </p>
        </div>
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Link href={`/news/${article.slug}`} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow news-card">
        <div className="relative w-full aspect-[16/9] bg-gray-100">
          <Image
            src={article.image}
            unoptimized={!canOptimize(article.image)}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes={sizes ?? CARD_SIZES.half}
          />
          {article.isBreaking && (
            <div className="absolute top-3 left-3 bg-[#C41E3A] text-white text-[10px] font-bold px-2 py-0.5 rounded">
              ব্রেকিং
            </div>
          )}
        </div>
        <div className="p-4">
          <h3
            className="text-base font-bold text-gray-900 leading-snug line-clamp-3 group-hover:text-[#C41E3A] transition-colors"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {article.title}
          </h3>
          <p className="mt-2 text-xs text-gray-500 line-clamp-2">{article.excerpt}</p>
          <div className="mt-3 flex items-center gap-2 text-xs text-gray-400">
            <span>{article.author}</span>
            <span>·</span>
            <span>{formatDate(article.date)}</span>
          </div>
        </div>
      </Link>
    );
  }

  // Default card
  return (
    <Link href={`/news/${article.slug}`} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow news-card">
      <div className="relative w-full aspect-[16/9] sm:aspect-[21/9] bg-gray-100">
        <Image
          src={article.image}
          unoptimized={!canOptimize(article.image)}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes={sizes ?? CARD_SIZES.grid3}
        />
        {article.isBreaking && (
          <div className="absolute top-3 left-3 bg-[#C41E3A] text-white text-[10px] font-bold px-2 py-0.5 rounded breaking-badge">
            ব্রেকিং
          </div>
        )}
      </div>
      <div className="p-4">
        <h3
          className="text-base font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-[#C41E3A] transition-colors"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {article.title}
        </h3>
        <p className="mt-2 text-xs text-gray-500 line-clamp-2">{article.excerpt}</p>
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
          <span className="font-medium text-gray-600">{article.author}</span>
          <span>{formatDate(article.date)}</span>
        </div>
      </div>
    </Link>
  );
}
