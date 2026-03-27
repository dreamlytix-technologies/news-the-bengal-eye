"use client";

import { use, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BreakingTicker from "@/components/layout/BreakingTicker";
import NewsCard from "@/components/news/NewsCard";
import Link from "next/link";
import { categories, getArticlesByCategory } from "@/lib/data";

const ITEMS_PER_PAGE = 9;

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = use(params);
  const [currentPage, setCurrentPage] = useState(1);

  const category = categories.find((c) => c.slug === slug);
  const allArticles = getArticlesByCategory(slug);
  const totalPages = Math.ceil(allArticles.length / ITEMS_PER_PAGE);
  const articles = allArticles.slice((currentPage - 1) * ITEMS_PER_PAGE, currentPage * ITEMS_PER_PAGE);

  if (!category) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-4xl font-bold text-gray-800 mb-4">Category Not Found</h1>
            <Link href="/" className="text-[#C41E3A] hover:underline">
              ← Back to Home
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <BreakingTicker />

      {/* Category header */}
      <div
        className="py-6"
        style={{
          background: `linear-gradient(135deg, ${category.color}15 0%, ${category.color}05 100%)`,
          borderBottom: `3px solid ${category.color}`,
        }}
      >
        <div className="max-w-7xl mx-auto px-4">
          {/* Breadcrumb */}
          {/* <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4">
            <Link href="/" className="hover:text-[#C41E3A] transition-colors">
              Home
            </Link>
            <span>›</span>
            <span style={{ color: category.color }} className="font-medium">
              {category.name}
            </span>
          </nav> */}

          <div className="flex items-start justify-between">
            <div>
              <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                {category.name} News
              </h1>
              <p className="text-gray-600 text-sm max-w-xl">{category.description}</p>
            </div>
            <div className="hidden sm:block text-right">
              <p className="text-4xl font-black" style={{ color: category.color }}>
                {category.articleCount}
              </p>
              <p className="text-xs text-gray-500 uppercase tracking-wider">Articles</p>
            </div>
          </div>
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        {/* Results meta */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-sm text-gray-500">
            Showing <span className="font-semibold text-gray-800">{articles.length}</span> of <span className="font-semibold text-gray-800">{allArticles.length}</span>{" "}
            articles
          </p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-gray-400">Sort by:</span>
            <select className="text-xs border border-gray-200 rounded px-2 py-1.5 text-gray-600 focus:outline-none focus:border-[#C41E3A]">
              <option>Latest</option>
              <option>Most Viewed</option>
              <option>Oldest</option>
            </select>
          </div>
        </div>

        {articles.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">No articles in this category yet.</p>
            <Link href="/" className="mt-4 inline-block text-[#C41E3A] hover:underline text-sm">
              ← Back to Home
            </Link>
          </div>
        ) : (
          <>
            {/* First article large */}
            <div className="mb-6">
              <NewsCard article={articles[0]} variant="hero" />
            </div>

            {/* Rest in grid */}
            {articles.length > 1 && (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-8">
                {articles.slice(1).map((article) => (
                  <NewsCard key={article.id} article={article} variant="default" />
                ))}
              </div>
            )}

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 py-6 border-t border-gray-200">
                <button
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  disabled={currentPage === 1}
                  className="px-4 py-2 text-sm border border-gray-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#C41E3A] hover:text-[#C41E3A] transition-colors"
                >
                  ← Previous
                </button>
                {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                  <button
                    key={page}
                    onClick={() => setCurrentPage(page)}
                    className={`w-10 h-10 text-sm rounded-lg font-medium transition-colors ${
                      page === currentPage ? "text-white" : "border border-gray-200 text-gray-600 hover:border-gray-400"
                    }`}
                    style={page === currentPage ? { background: category.color } : undefined}
                  >
                    {page}
                  </button>
                ))}
                <button
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  disabled={currentPage === totalPages}
                  className="px-4 py-2 text-sm border border-gray-200 rounded-lg disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#C41E3A] hover:text-[#C41E3A] transition-colors"
                >
                  Next →
                </button>
              </div>
            )}
          </>
        )}

        {/* Other categories */}
        <div className="mt-10 pt-8 border-t border-gray-200">
          <h3 className="text-base font-bold text-gray-700 mb-4 uppercase tracking-wider text-xs">Other Categories</h3>
          <div className="flex flex-wrap gap-3">
            {categories
              .filter((c) => c.slug !== slug)
              .map((cat) => (
                <Link
                  key={cat.slug}
                  href={`/category/${cat.slug}`}
                  className="flex items-center gap-2 px-4 py-2 rounded-full text-sm font-semibold transition-colors hover:opacity-80"
                  style={{ background: cat.bgColor, color: cat.color }}
                >
                  {cat.name}
                  <span className="text-xs opacity-60">{cat.articleCount}</span>
                </Link>
              ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
