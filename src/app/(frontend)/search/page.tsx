import type { Metadata } from "next";
import Link from "next/link";
import NewsCard from "@/components/news/NewsCard";
import PageLinks from "@/components/news/PageLinks";
import { listPublicArticles } from "@/lib/services/articles";
import { getCategories } from "@/lib/services/site";
import { toBnDigits } from "@/lib/format";

const PER_PAGE = 12;
const POPULAR = ["ক্রিকেট", "কলকাতা", "দুর্গাপুজো", "মেট্রো", "বাজেট", "মোহনবাগান"];

type Props = { searchParams: Promise<{ q?: string; category?: string; page?: string }> };

export async function generateMetadata({ searchParams }: Props): Promise<Metadata> {
  const q = ((await searchParams).q ?? "").trim();
  return { title: q ? `"${q}" — অনুসন্ধানের ফল` : "খবর খুঁজুন", robots: { index: false } };
}

export default async function SearchPage({ searchParams }: Props) {
  const sp = await searchParams;
  const q = (sp.q ?? "").trim().slice(0, 100);
  const page = Math.max(1, Number(sp.page) || 1);
  const selected = sp.category ?? "";

  const [categories, results, all] = await Promise.all([
    getCategories(),
    listPublicArticles({ q: q || undefined, category: selected || undefined, page, limit: PER_PAGE }),
    q ? listPublicArticles({ q, limit: 100 }) : Promise.resolve(null),
  ]);
  const counts: Record<string, number> = {};
  for (const a of all?.items ?? []) counts[a.category.slug] = (counts[a.category.slug] ?? 0) + 1;
  const pill = (active: boolean) =>
    `px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
      active ? "text-white" : "bg-white text-gray-600 border border-gray-200 hover:border-gray-400"
    }`;
  const filterHref = (cat?: string) => {
    const s = new URLSearchParams();
    if (q) s.set("q", q);
    if (cat) s.set("category", cat);
    return `/search?${s.toString()}`;
  };

  return (
    <>
      <div className="bg-[#111827] py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-2xl sm:text-3xl font-black text-white mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
            {q ? `“${q}” — অনুসন্ধানের ফল` : "দ্য বেঙ্গল আই-তে খবর খুঁজুন"}
          </h1>
          <form action="/search" method="get" className="flex gap-3 max-w-2xl mx-auto">
            <div className="flex-1 relative">
              <svg className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="search"
                name="q"
                defaultValue={q}
                placeholder="খবর, বিষয় বা ব্যক্তির নাম…"
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300"
              />
            </div>
            <button type="submit" className="px-6 py-3.5 bg-[#C41E3A] text-white font-semibold rounded-xl text-sm hover:bg-[#9B1530] transition-colors">
              খুঁজুন
            </button>
          </form>
          {!q && (
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <span className="text-xs text-gray-500 self-center">জনপ্রিয়:</span>
              {POPULAR.map((term) => (
                <Link
                  key={term}
                  href={`/search?q=${encodeURIComponent(term)}`}
                  className="px-3 py-1.5 bg-gray-700 text-gray-300 text-xs rounded-full hover:bg-[#C41E3A] hover:text-white transition-colors"
                >
                  {term}
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-6 w-full">
        {q && (
          <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2">
            <Link href={filterHref()} className={pill(!selected)} style={!selected ? { background: "#C41E3A" } : undefined}>
              সব ({toBnDigits(all?.total ?? 0)})
            </Link>
            {categories.map((cat) =>
              counts[cat.slug] ? (
                <Link
                  key={cat.slug}
                  href={filterHref(cat.slug)}
                  className={pill(selected === cat.slug)}
                  style={selected === cat.slug ? { background: cat.color } : undefined}
                >
                  {cat.name} ({toBnDigits(counts[cat.slug])})
                </Link>
              ) : null,
            )}
          </div>
        )}

        {results.items.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-xl font-semibold text-gray-700 mb-2">কোনো ফল পাওয়া যায়নি</p>
            <p className="text-gray-400 text-sm mb-6">অন্য শব্দ দিয়ে চেষ্টা করুন অথবা বিভাগ অনুযায়ী দেখুন</p>
            <div className="flex flex-wrap justify-center gap-3">
              {categories.map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="px-4 py-2 rounded-full text-sm font-medium"
                  style={{ background: cat.bgColor, color: cat.color }}
                >
                  {cat.name}
                </Link>
              ))}
            </div>
          </div>
        ) : (
          <>
            {q ? (
              <p className="text-sm text-gray-500 mb-6">
                “<span className="font-semibold text-gray-800">{q}</span>” লিখে{" "}
                <span className="font-semibold text-gray-800">{toBnDigits(results.total)}</span>টি খবর পাওয়া গেছে
              </p>
            ) : (
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-[#C41E3A] rounded-full" />
                <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                  সব খবর
                </h2>
              </div>
            )}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {results.items.map((article) => (
                <NewsCard key={article.id} article={article} variant="default" />
              ))}
            </div>
            <PageLinks page={page} totalPages={results.totalPages} basePath="/search" params={{ q, category: selected }} />
          </>
        )}
      </main>
    </>
  );
}
