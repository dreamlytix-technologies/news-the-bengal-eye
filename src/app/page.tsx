import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BreakingTicker from "@/components/layout/BreakingTicker";
import NewsCard from "@/components/news/NewsCard";
import Link from "next/link";
import Image from "next/image";
import {
  newsArticles,
  getFeaturedArticles,
  getTrendingArticles,
  getArticlesByCategory,
  categories,
} from "@/lib/data";

export default function HomePage() {
  const featured = getFeaturedArticles();
  const heroArticle = featured[0] ?? newsArticles[0];
  const heroSecondary = featured.slice(1, 3);
  const latestNews = newsArticles.slice(0, 6);
  const trending = getTrendingArticles(6);
  const politicsArticles = getArticlesByCategory("politics").slice(0, 4);
  const techArticles = getArticlesByCategory("technology").slice(0, 3);
  const entertainmentArticles = getArticlesByCategory("entertainment").slice(
    0,
    3,
  );

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <BreakingTicker />

      <main className="flex-1">
        {/* ── HERO SECTION ── */}
        <section className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {/* Main hero */}
            <div className="lg:col-span-2">
              <NewsCard article={heroArticle} variant="hero" />
            </div>
            {/* Secondary featured */}
            <div className="flex flex-col gap-5">
              {(heroSecondary.length > 0
                ? heroSecondary
                : newsArticles.slice(1, 3)
              ).map((a) => (
                <NewsCard key={a.id} article={a} variant="hero" />
              ))}
            </div>
          </div>
        </section>

        {/* ── AD BANNER ── */}
        <div className="max-w-7xl mx-auto px-4 mb-4">
          <div className="w-full h-20 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl border border-gray-200 flex items-center justify-center">
            <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">
              Advertisement — Google AdSense
            </p>
          </div>
        </div>

        {/* ── LATEST NEWS + TRENDING SIDEBAR ── */}
        <section className="max-w-7xl mx-auto px-4 py-4">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            {/* Latest articles grid */}
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3 mb-5">
                <div className="w-1 h-6 bg-[#C41E3A] rounded-full" />
                <h2
                  className="text-xl font-bold text-gray-900"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Latest News
                </h2>
                <Link
                  href="/search"
                  className="ml-auto text-xs text-[#C41E3A] hover:underline font-medium"
                >
                  View all →
                </Link>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {latestNews.map((article) => (
                  <NewsCard
                    key={article.id}
                    article={article}
                    variant="default"
                  />
                ))}
              </div>
            </div>

            {/* Sidebar */}
            <aside className="space-y-6">
              {/* Trending */}
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 bg-[#C41E3A] rounded-full" />
                  <h3
                    className="text-base font-bold text-gray-900"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    Trending Now
                  </h3>
                </div>
                <div>
                  {trending.map((article, i) => (
                    <Link
                      key={article.id}
                      href={`/news/${article.slug}`}
                      className="group flex items-start gap-3 py-3 border-b border-gray-100 last:border-0 hover:pl-0.5 transition-all"
                    >
                      <span
                        className="text-2xl font-black text-gray-200 leading-none flex-shrink-0 group-hover:text-[#C41E3A] transition-colors"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h4
                          className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-[#C41E3A] transition-colors"
                          style={{ fontFamily: "var(--font-playfair)" }}
                        >
                          {article.title}
                        </h4>
                        <p className="text-[11px] text-gray-400 mt-0.5">
                          {article.views.toLocaleString()} views
                        </p>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>

              {/* Category quick links */}
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 bg-[#C41E3A] rounded-full" />
                  <h3
                    className="text-base font-bold text-gray-900"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    Browse by Topic
                  </h3>
                </div>
                <div className="flex flex-col gap-2">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      className="px-3 py-1.5 rounded-full text-xs font-semibold transition-colors hover:opacity-80 w-fit"
                      style={{ color: cat.color, background: cat.bgColor }}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>

            </aside>
          </div>
        </section>

        {/* ── POLITICS SECTION ── */}
        <CategorySection
          title="Politics"
          slug="politics"
          color="#DC2626"
          articles={politicsArticles}
        />

        {/* ── TECH + ENTERTAINMENT SIDE BY SIDE ── */}
        <section className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Technology */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-1 h-6 rounded-full"
                  style={{ background: "#7C3AED" }}
                />
                <h2
                  className="text-xl font-bold text-gray-900"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Technology
                </h2>
                <Link
                  href="/category/technology"
                  className="ml-auto text-xs font-medium transition-colors hover:underline"
                  style={{ color: "#7C3AED" }}
                >
                  More →
                </Link>
              </div>
              <div className="space-y-2">
                {techArticles.map((a, i) => (
                  <div key={a.id}>
                    {i === 0 ? (
                      <NewsCard article={a} variant="featured" />
                    ) : (
                      <NewsCard article={a} variant="horizontal" />
                    )}
                  </div>
                ))}
              </div>
            </div>

            {/* Entertainment */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-1 h-6 rounded-full"
                  style={{ background: "#D97706" }}
                />
                <h2
                  className="text-xl font-bold text-gray-900"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Entertainment
                </h2>
                <Link
                  href="/category/entertainment"
                  className="ml-auto text-xs font-medium transition-colors hover:underline"
                  style={{ color: "#D97706" }}
                >
                  More →
                </Link>
              </div>
              <div className="space-y-2">
                {entertainmentArticles.map((a, i) => (
                  <div key={a.id}>
                    {i === 0 ? (
                      <NewsCard article={a} variant="featured" />
                    ) : (
                      <NewsCard article={a} variant="horizontal" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* ── BOTTOM AD ── */}
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="w-full h-20 bg-gradient-to-r from-gray-100 to-gray-200 rounded-xl border border-gray-200 flex items-center justify-center">
            <p className="text-xs text-gray-400 font-medium tracking-widest uppercase">
              Advertisement — 728 × 90 Leaderboard
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

function CategorySection({
  title,
  slug,
  color,
  articles,
}: {
  title: string;
  slug: string;
  color: string;
  articles: ReturnType<typeof getArticlesByCategory>;
}) {
  return (
    <section className="max-w-7xl mx-auto px-4 py-6">
      <div className="flex items-center gap-3 mb-5">
        <div className="w-1 h-6 rounded-full" style={{ background: color }} />
        <h2
          className="text-xl font-bold text-gray-900"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {title}
        </h2>
        <div className="flex-1 border-b border-gray-200 ml-2" />
        <Link
          href={`/category/${slug}`}
          className="text-xs font-medium transition-colors hover:underline"
          style={{ color }}
        >
          More {title} →
        </Link>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {articles.map((article) => (
          <NewsCard key={article.id} article={article} variant="default" />
        ))}
      </div>
    </section>
  );
}
