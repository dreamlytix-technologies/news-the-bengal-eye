import Link from "next/link";
import Image from "next/image";
import type { NewsArticle } from "@/types";

interface NewsCardProps {
  article: NewsArticle;
  variant?: "default" | "horizontal" | "hero" | "compact" | "featured";
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-BD", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

function formatViews(views: number) {
  if (views >= 1000) return `${(views / 1000).toFixed(1)}k`;
  return views.toString();
}

export default function NewsCard({ article, variant = "default" }: NewsCardProps) {
  const categoryStyle = {
    color: article.category.color,
    background: article.category.bgColor,
  };

  if (variant === "hero") {
    return (
      <Link href={`/news/${article.slug}`} className="group block relative overflow-hidden rounded-xl news-card">
        <div className="relative w-full aspect-[16/9]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
          {article.isBreaking && (
            <div className="absolute top-4 left-4 bg-[#C41E3A] text-white text-xs font-bold px-2.5 py-1 rounded breaking-badge">
              BREAKING
            </div>
          )}
          <div className="absolute bottom-0 left-0 right-0 p-6">
            <h2
              className="mt-3 text-xl sm:text-2xl lg:text-3xl font-bold text-white leading-tight line-clamp-3"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {article.title}
            </h2>
            <p className="mt-2 text-gray-300 text-sm line-clamp-2 hidden sm:block">{article.excerpt}</p>
            <div className="mt-3 flex items-center gap-3 text-xs text-gray-400">
              <span>{article.author}</span>
              <span>·</span>
              <span>{formatDate(article.date)}</span>
              <span>·</span>
              <span>{article.readTime} min read</span>
              <span>·</span>
              <span>{formatViews(article.views)} views</span>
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
        <div className="relative w-24 h-24 flex-shrink-0 rounded-lg overflow-hidden">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-300"
            sizes="96px"
          />
        </div>
        <div className="flex-1 min-w-0">
          <h3
            className="mt-1 text-sm font-semibold text-gray-900 leading-snug line-clamp-2 group-hover:text-[#C41E3A] transition-colors"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {article.title}
          </h3>
          <p className="mt-1 text-xs text-gray-500">{formatDate(article.date)}</p>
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
          #{article.id}
        </span>
        <div>
          <h4
            className="text-sm font-semibold text-gray-900 line-clamp-2 leading-snug group-hover:text-[#C41E3A] transition-colors"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {article.title}
          </h4>
          <p className="text-xs text-gray-500 mt-1">
            {formatViews(article.views)} views · {formatDate(article.date)}
          </p>
        </div>
      </Link>
    );
  }

  if (variant === "featured") {
    return (
      <Link href={`/news/${article.slug}`} className="group block bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-md transition-shadow news-card">
        <div className="relative w-full aspect-[16/9]">
          <Image
            src={article.image}
            alt={article.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          {article.isBreaking && (
            <div className="absolute top-3 left-3 bg-[#C41E3A] text-white text-[10px] font-bold px-2 py-0.5 rounded">
              BREAKING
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
      <div className="relative w-full aspect-[21/9]">
        <Image
          src={article.image}
          alt={article.title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-500"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {article.isBreaking && (
          <div className="absolute top-3 left-3 bg-[#C41E3A] text-white text-[10px] font-bold px-2 py-0.5 rounded breaking-badge">
            BREAKING
          </div>
        )}
      </div>
      <div className="p-4">
        <div className="flex items-center justify-end mb-2">
          <span className="text-xs text-gray-400">{article.readTime} min read</span>
        </div>
        <h3
          className="text-base font-bold text-gray-900 leading-snug line-clamp-2 group-hover:text-[#C41E3A] transition-colors"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {article.title}
        </h3>
        <p className="mt-2 text-xs text-gray-500 line-clamp-2">{article.excerpt}</p>
        <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-gray-400">
          <span className="font-medium text-gray-600">{article.author}</span>
          <div className="flex items-center gap-2">
            <span>{formatDate(article.date)}</span>
            <span>·</span>
            <span>{formatViews(article.views)} views</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
