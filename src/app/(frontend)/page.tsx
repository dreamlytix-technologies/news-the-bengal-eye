import Link from "next/link";
import NewsCard, { CARD_SIZES } from "@/components/news/NewsCard";
import SectionHeading from "@/components/news/SectionHeading";
import JsonLd from "@/components/news/JsonLd";
import { getHomepageData, listPublicArticles } from "@/lib/services/articles";
import { getCategories, getSettings } from "@/lib/services/site";
import { toBnDigits } from "@/lib/format";
import type { NewsArticle } from "@/types";

export default async function HomePage() {
  const [{ latest, featured, trending }, categories, settings] = await Promise.all([
    getHomepageData(),
    getCategories(),
    getSettings(),
  ]);

  if (latest.length === 0) {
    return (
      <main className="flex-1 flex items-center justify-center py-24 text-center px-4">
        <div>
          <p className="text-xl font-semibold text-gray-700">এখনও কোনো খবর প্রকাশিত হয়নি।</p>
          <p className="text-sm text-gray-500 mt-2">অ্যাডমিন প্যানেল থেকে প্রথম খবরটি প্রকাশ করুন।</p>
        </div>
      </main>
    );
  }

  const heroArticle = featured[0] ?? latest[0];
  const heroSecondary = featured.find((a) => a.id !== heroArticle.id) ?? latest.find((a) => a.id !== heroArticle.id);
  const shown = new Set([heroArticle.id, heroSecondary?.id]);
  const latestNews = latest.filter((a) => !shown.has(a.id)).slice(0, 6);

  // Category blocks: first three categories get a 4-card row, the remaining ones share a two-column block.
  const blocks = await Promise.all(
    categories.map(async (c) => ({ category: c, articles: (await listPublicArticles({ category: c.slug, limit: 4 })).items })),
  );
  const nonEmpty = blocks.filter((b) => b.articles.length > 0);
  const rowBlocks = nonEmpty.slice(0, 3);
  const pairBlocks = nonEmpty.slice(3);

  return (
    <main className="flex-1">
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "WebSite",
          name: settings.siteName,
          url: settings.siteUrl,
          inLanguage: "bn",
          potentialAction: {
            "@type": "SearchAction",
            target: `${settings.siteUrl}/search?q={search_term_string}`,
            "query-input": "required name=search_term_string",
          },
        }}
      />

      {/* ── HERO ── */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          <div className="lg:col-span-2">
            <NewsCard article={heroArticle} variant="hero" sizes={CARD_SIZES.heroMain} preload />
          </div>
          {heroSecondary && (
            <div className="flex flex-col">
              <div className="h-full [&>a]:h-full [&>a>div]:h-full [&>a>div]:aspect-auto">
                <NewsCard article={heroSecondary} variant="hero" sizes={CARD_SIZES.heroSide} />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* ── LATEST + TRENDING ── */}
      <section className="max-w-7xl mx-auto px-4 py-4">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8 items-stretch">
          <div className="lg:col-span-3 flex flex-col">
            <SectionHeading title="সর্বশেষ খবর" href="/search" linkLabel="সব খবর →" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 flex-1">
              {latestNews.map((article) => (
                <NewsCard key={article.id} article={article} variant="default" sizes={CARD_SIZES.grid4} />
              ))}
            </div>
          </div>
          <aside className="flex flex-col space-y-6">
            <TrendingBox articles={trending} />
          </aside>
        </div>
      </section>

      {rowBlocks.map(({ category, articles }) => (
        <section key={category.slug} className="max-w-7xl mx-auto px-4 py-6">
          <SectionHeading
            title={category.name}
            color={category.color}
            href={`/category/${category.slug}`}
            linkLabel={`আরও ${category.name} →`}
            rule
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {articles.map((article) => (
              <NewsCard key={article.id} article={article} variant="default" sizes={CARD_SIZES.grid4} />
            ))}
          </div>
        </section>
      ))}

      {pairBlocks.length > 0 && (
        <section className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {pairBlocks.map(({ category, articles }) => (
              <div key={category.slug}>
                <SectionHeading title={category.name} color={category.color} href={`/category/${category.slug}`} linkLabel="আরও →" />
                <div className="space-y-2">
                  {articles.slice(0, 3).map((a, i) => (
                    <NewsCard key={a.id} article={a} variant={i === 0 ? "featured" : "horizontal"} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </main>
  );
}

function TrendingBox({ articles }: { articles: NewsArticle[] }) {
  return (
    <div className="bg-white rounded-xl p-5 shadow-sm flex-1 flex flex-col">
      <div className="flex items-center gap-2 mb-4">
        <div className="w-1 h-5 bg-[#C41E3A] rounded-full" />
        <h3 className="text-base font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
          সবচেয়ে বেশি পঠিত
        </h3>
      </div>
      <div className="flex-1 flex flex-col justify-between">
        {articles.map((article, i) => (
          <Link
            key={article.id}
            href={`/news/${article.slug}`}
            className="group flex items-start gap-3 py-3 border-b border-gray-100 last:border-0"
          >
            <span className="text-2xl font-black text-[#C41E3A] leading-none flex-shrink-0" style={{ fontFamily: "var(--font-playfair)" }}>
              {toBnDigits(String(i + 1).padStart(2, "0"))}
            </span>
            <h4
              className="text-sm font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-[#C41E3A] transition-colors"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {article.title}
            </h4>
          </Link>
        ))}
      </div>
    </div>
  );
}
