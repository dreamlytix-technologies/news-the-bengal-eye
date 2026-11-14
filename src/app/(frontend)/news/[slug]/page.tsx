import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { canOptimize } from "@/lib/images";
import NewsCard, { CARD_SIZES } from "@/components/news/NewsCard";
import JsonLd from "@/components/news/JsonLd";
import ShareButtons from "@/components/news/ShareButtons";
import CommentSection from "@/components/news/CommentSection";
import ViewTracker from "@/components/news/ViewTracker";
import { getPublicArticleBySlug, getRelatedArticles, listPublicArticles } from "@/lib/services/articles";
import { getSettings, listApprovedComments } from "@/lib/services/site";
import { bnCompact, bnDateTime, toBnDigits } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getPublicArticleBySlug((await params).slug);
  if (!article) return { title: "খবর পাওয়া যায়নি" };
  const title = article.metaTitle || article.title;
  const description = article.metaDescription || article.excerpt;
  return {
    title,
    description,
    keywords: article.tags,
    alternates: { canonical: `/news/${article.slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      images: [{ url: article.image }],
      publishedTime: article.date,
      modifiedTime: article.updatedAt,
      authors: [article.author],
      section: article.category.name,
      tags: article.tags,
    },
    twitter: { card: "summary_large_image", title, description, images: [article.image] },
  };
}

export default async function NewsPage({ params }: Props) {
  const article = await getPublicArticleBySlug((await params).slug);
  if (!article) notFound();

  const [related, trending, comments, settings] = await Promise.all([
    getRelatedArticles(article, 5),
    listPublicArticles({ sort: "popular", limit: 5, excludeIds: [article.id] }),
    listApprovedComments(article.id),
    getSettings(),
  ]);
  const url = `${settings.siteUrl}/news/${article.slug}`;

  return (
    <main className="flex-1 max-w-7xl mx-auto px-4 py-4 w-full">
      <ViewTracker slug={article.slug} />
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "NewsArticle",
          headline: article.title,
          description: article.excerpt,
          image: [article.image],
          datePublished: article.date,
          dateModified: article.updatedAt,
          inLanguage: "bn",
          articleSection: article.category.name,
          keywords: article.tags.join(", "),
          author: [{ "@type": "Person", name: article.author }],
          publisher: { "@type": "Organization", name: settings.siteName },
          mainEntityOfPage: url,
        }}
      />
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
        <article className="lg:col-span-2">
          <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4" aria-label="breadcrumb">
            <Link href="/" className="hover:text-[#C41E3A]">
              প্রচ্ছদ
            </Link>
            <span>›</span>
            <Link href={`/category/${article.category.slug}`} style={{ color: article.category.color }}>
              {article.category.name}
            </Link>
            <span>›</span>
            <span className="text-gray-400 truncate max-w-[220px]">{article.title}</span>
          </nav>

          <div className="flex items-center gap-2 mb-4">
            <Link
              href={`/category/${article.category.slug}`}
              className="px-3 py-1 text-xs font-bold rounded-full"
              style={{ color: article.category.color, background: article.category.bgColor }}
            >
              {article.category.name}
            </Link>
            {article.isBreaking && (
              <span className="px-3 py-1 bg-[#C41E3A] text-white text-xs font-bold rounded-full breaking-badge">ব্রেকিং নিউজ</span>
            )}
          </div>

          <h1
            className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-snug mb-4"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {article.title}
          </h1>

          {article.excerpt && (
            <p className="text-base text-gray-600 leading-relaxed mb-5 pl-4 border-l-4" style={{ borderColor: article.category.color }}>
              {article.excerpt}
            </p>
          )}

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-gray-500 mb-5">
            <span className="font-medium text-gray-700">{article.author}</span>
            <span>·</span>
            <time dateTime={article.date}>{bnDateTime(article.date)}</time>
            <span>·</span>
            <span>{toBnDigits(article.readTime)} মিনিটে পড়ুন</span>
            <span>·</span>
            <span>{bnCompact(article.views)} বার পড়া হয়েছে</span>
          </div>

          <div className="relative w-full aspect-[16/9] rounded-xl overflow-hidden mb-6 shadow-lg bg-gray-200">
            <Image src={article.image} unoptimized={!canOptimize(article.image)} alt={article.title} fill className="object-cover" loading="eager" fetchPriority="high" sizes={CARD_SIZES.heroMain} />
          </div>

          <ShareButtons url={url} title={article.title} />

          <div
            className="article-content bg-white rounded-xl p-5 sm:p-6 shadow-sm"
            dangerouslySetInnerHTML={{ __html: article.content }}
          />

          {article.tags.length > 0 && (
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="text-xs text-gray-500 font-medium mr-2 self-center">ট্যাগ:</span>
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gray-200 transition-colors"
                >
                  #{tag}
                </Link>
              ))}
            </div>
          )}

          <div className="mt-6 px-4 py-3 bg-white rounded-lg shadow-sm flex items-center gap-3">
            <Image src={article.authorAvatar} unoptimized={!canOptimize(article.authorAvatar)} alt={article.author} width={44} height={44} className="rounded-full object-cover flex-shrink-0" />
            <div>
              <p className="text-[11px] text-gray-400">প্রতিবেদক</p>
              <h4 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                {article.author}
              </h4>
              {article.authorBio && <p className="text-xs text-gray-500 mt-0.5">{article.authorBio}</p>}
            </div>
          </div>

          <CommentSection articleId={article.id} initialComments={comments} />
        </article>

        <aside className="space-y-6">
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1 h-5 bg-[#C41E3A] rounded-full" />
              <h3 className="text-base font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                সবচেয়ে বেশি পঠিত
              </h3>
            </div>
            {trending.items.map((t, i) => (
              <Link key={t.id} href={`/news/${t.slug}`} className="group flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
                <span className="text-2xl font-black text-[#C41E3A] leading-none flex-shrink-0" style={{ fontFamily: "var(--font-playfair)" }}>
                  {toBnDigits(String(i + 1).padStart(2, "0"))}
                </span>
                <h4
                  className="text-sm font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-[#C41E3A] transition-colors"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {t.title}
                </h4>
              </Link>
            ))}
          </div>

          {related.length > 0 && (
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-[#C41E3A] rounded-full" />
                <h3 className="text-base font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                  আরও পড়ুন
                </h3>
              </div>
              <div className="space-y-3">
                {related.map((r) => (
                  <NewsCard key={r.id} article={r} variant="horizontal" />
                ))}
              </div>
            </div>
          )}
        </aside>
      </div>
    </main>
  );
}
