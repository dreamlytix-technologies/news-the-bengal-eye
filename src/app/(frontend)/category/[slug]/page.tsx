import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import NewsCard, { CARD_SIZES } from "@/components/news/NewsCard";
import PageLinks from "@/components/news/PageLinks";
import SortSelect from "@/components/news/SortSelect";
import { listPublicArticles, type ArticleSort } from "@/lib/services/articles";
import { getCategories, getCategoryBySlug } from "@/lib/services/site";
import { toBnDigits } from "@/lib/format";

const PER_PAGE = 10;

type Props = {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ page?: string; sort?: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = await getCategoryBySlug((await params).slug);
  if (!category) return { title: "বিভাগ পাওয়া যায়নি" };
  return {
    title: `${category.name} — সর্বশেষ খবর`,
    description: category.description,
    alternates: { canonical: `/category/${category.slug}` },
  };
}

export default async function CategoryPage({ params, searchParams }: Props) {
  const { slug } = await params;
  const sp = await searchParams;
  const category = await getCategoryBySlug(slug);
  if (!category) notFound();

  const page = Math.max(1, Number(sp.page) || 1);
  const sort = (["latest", "popular", "oldest"].includes(sp.sort ?? "") ? sp.sort : "latest") as ArticleSort;
  const [{ items: articles, totalPages, total }, categories] = await Promise.all([
    listPublicArticles({ category: category.slug, page, limit: PER_PAGE, sort }),
    getCategories(),
  ]);

  return (
    <>
      <div
        className="py-4"
        style={{
          background: `linear-gradient(135deg, ${category.color}15 0%, ${category.color}05 100%)`,
          borderBottom: `1px solid ${category.color}`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4 flex items-start justify-between gap-4">
          <div>
            <nav className="flex items-center gap-2 text-xs text-gray-500 mb-1">
              <Link href="/" className="hover:text-[#C41E3A]">
                প্রচ্ছদ
              </Link>
              <span>›</span>
              <span style={{ color: category.color }}>{category.name}</span>
            </nav>
            <h1 className="text-xl sm:text-2xl font-black text-gray-900 mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
              {category.name}
            </h1>
            <p className="text-gray-600 text-sm max-w-xl">{category.description}</p>
          </div>
          <div className="hidden sm:block text-right">
            <p className="text-2xl font-black" style={{ color: category.color }}>
              {toBnDigits(total)}
            </p>
            <p className="text-[11px] text-gray-500">টি খবর</p>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-4 w-full">
        {articles.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">এই বিভাগে এখনও কোনো খবর নেই।</p>
            <Link href="/" className="mt-4 inline-block text-[#C41E3A] hover:underline text-sm">
              ← প্রচ্ছদে ফিরুন
            </Link>
          </div>
        ) : (
          <>
            <div className="flex justify-end mb-4">
              <SortSelect value={sort} />
            </div>
            {page === 1 && (
              <div className="mb-6">
                <NewsCard article={articles[0]} variant="hero" sizes={CARD_SIZES.heroFull} preload />
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
              {(page === 1 ? articles.slice(1) : articles).map((article) => (
                <NewsCard key={article.id} article={article} variant="default" />
              ))}
            </div>
            <PageLinks
              page={page}
              totalPages={totalPages}
              basePath={`/category/${category.slug}`}
              params={{ sort: sort === "latest" ? undefined : sort }}
              color={category.color}
            />
          </>
        )}

        <div className="mt-10 pt-8 border-t border-gray-200">
          <h3 className="text-sm font-bold text-gray-700 mb-4">অন্যান্য বিভাগ</h3>
          <div className="flex flex-wrap gap-3">
            {categories
              .filter((c) => c.slug !== category.slug)
              .map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-semibold transition-colors hover:opacity-80"
                  style={{ background: cat.bgColor, color: cat.color }}
                >
                  {cat.name}
                  <span className="text-xs opacity-60">{toBnDigits(cat.articleCount)}</span>
                </Link>
              ))}
          </div>
        </div>
      </main>
    </>
  );
}
