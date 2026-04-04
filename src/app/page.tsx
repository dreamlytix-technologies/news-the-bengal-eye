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
} from "@/lib/data";

export default function HomePage() {
  const featured = getFeaturedArticles();
  const heroArticle = featured[0] ?? newsArticles[0];
  const heroSecondary = featured.slice(1, 3);
  const latestNews = newsArticles.slice(0, 3);
  const trending = getTrendingArticles(4);
  const sportsArticles = getArticlesByCategory("sports").slice(0, 4);
  const socialArticles = getArticlesByCategory("social-media").slice(0, 3);
  const localArticles = getArticlesByCategory("local-news").slice(0, 3);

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
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-stretch">
            {/* Latest articles grid */}
            <div className="lg:col-span-3 flex flex-col">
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
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 flex-1 auto-rows-fr">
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
            <aside className="flex flex-col space-y-6">
              {/* Trending */}
              <div className="bg-white rounded-xl p-5 shadow-sm flex-1 flex flex-col">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 bg-[#C41E3A] rounded-full" />
                  <h3
                    className="text-base font-bold text-gray-900"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    Trending Now
                  </h3>
                </div>
                <div className="flex-1 flex flex-col justify-between">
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

            </aside>
          </div>
        </section>

        {/* ── SPORTS SECTION ── */}
        <CategorySection
          title="Sports"
          slug="sports"
          color="#DC2626"
          articles={sportsArticles}
        />

        {/* ── SOCIAL MEDIA + LOCAL NEWS SIDE BY SIDE ── */}
        <section className="max-w-7xl mx-auto px-4 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Social Media */}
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
                  Social Media
                </h2>
                <Link
                  href="/category/social-media"
                  className="ml-auto text-xs font-medium transition-colors hover:underline"
                  style={{ color: "#7C3AED" }}
                >
                  More →
                </Link>
              </div>
              <div className="space-y-2">
                {socialArticles.map((a, i) => (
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

            {/* Local News */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-1 h-6 rounded-full"
                  style={{ background: "#059669" }}
                />
                <h2
                  className="text-xl font-bold text-gray-900"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Local News
                </h2>
                <Link
                  href="/category/local-news"
                  className="ml-auto text-xs font-medium transition-colors hover:underline"
                  style={{ color: "#059669" }}
                >
                  More →
                </Link>
              </div>
              <div className="space-y-2">
                {localArticles.map((a, i) => (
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
