"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsCard from "@/components/news/NewsCard";
import Link from "next/link";
import { searchArticles, categories, newsArticles } from "@/lib/data";

function SearchResults() {
  const searchParams = useSearchParams();
  const router = useRouter();
  const initialQuery = searchParams.get("q") ?? "";
  const [query, setQuery] = useState(initialQuery);
  const [inputValue, setInputValue] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState("all");

  const results = searchArticles(query);
  const filteredResults =
    selectedCategory === "all"
      ? results
      : results.filter((a) => a.category.slug === selectedCategory);

  const popularSearches = [
    "Politics",
    "Cricket",
    "Technology",
    "Delhi Metro",
    "Economy",
    "Farmers",
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setQuery(inputValue);
    router.push(`/search?q=${encodeURIComponent(inputValue)}`, {
      scroll: false,
    });
  };

  useEffect(() => {
    setQuery(initialQuery);
    setInputValue(initialQuery);
  }, [initialQuery]);

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />

      {/* Search hero */}
      <div className="bg-[#111827] py-12">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h1
            className="text-3xl font-black text-white mb-6"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            {query ? `Results for "${query}"` : "Search The Bengal Eye"}
          </h1>
          <form
            onSubmit={handleSearch}
            className="flex gap-3 max-w-2xl mx-auto"
          >
            <div className="flex-1 relative">
              <svg
                className="w-5 h-5 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Search for news, topics, people..."
                className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white text-gray-800 text-sm placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300"
                autoFocus
              />
            </div>
            <button
              type="submit"
              className="px-6 py-3.5 bg-[#C41E3A] text-white font-semibold rounded-xl text-sm hover:bg-[#9B1530] transition-colors"
            >
              Search
            </button>
          </form>

          {/* Popular searches */}
          {!query && (
            <div className="mt-5 flex flex-wrap justify-center gap-2">
              <span className="text-xs text-gray-500 self-center">
                Popular:
              </span>
              {popularSearches.map((term) => (
                <button
                  key={term}
                  onClick={() => {
                    setInputValue(term);
                    setQuery(term);
                    router.push(`/search?q=${encodeURIComponent(term)}`);
                  }}
                  className="px-3 py-1.5 bg-gray-700 text-gray-300 text-xs rounded-full hover:bg-[#C41E3A] hover:text-white transition-colors"
                >
                  {term}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      <main className="flex-1 max-w-7xl mx-auto px-4 py-4 w-full">
        {query && (
          <>
            {/* Filter bar */}
            <div className="flex items-center gap-3 mb-6 overflow-x-auto pb-2">
              <button
                onClick={() => setSelectedCategory("all")}
                className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                  selectedCategory === "all"
                    ? "bg-[#C41E3A] text-white"
                    : "bg-white text-gray-600 border border-gray-200 hover:border-[#C41E3A]"
                }`}
              >
                All ({results.length})
              </button>
              {categories.map((cat) => {
                const count = results.filter(
                  (a) => a.category.slug === cat.slug,
                ).length;
                if (count === 0) return null;
                return (
                  <button
                    key={cat.slug}
                    onClick={() => setSelectedCategory(cat.slug)}
                    className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors ${
                      selectedCategory === cat.slug
                        ? "text-white"
                        : "bg-white text-gray-600 border border-gray-200 hover:border-gray-400"
                    }`}
                    style={
                      selectedCategory === cat.slug
                        ? { background: cat.color }
                        : undefined
                    }
                  >
                    {cat.name} ({count})
                  </button>
                );
              })}
            </div>

            {/* Results */}
            {filteredResults.length === 0 ? (
              <div className="text-center py-20">
                <svg
                  className="w-16 h-16 text-gray-200 mx-auto mb-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1}
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  />
                </svg>
                <p className="text-xl font-semibold text-gray-700 mb-2">
                  No results found
                </p>
                <p className="text-gray-400 text-sm mb-6">
                  Try different keywords or browse by category
                </p>
                <div className="flex flex-wrap justify-center gap-3">
                  {categories.map((cat) => (
                    <Link
                      key={cat.slug}
                      href={`/category/${cat.slug}`}
                      className="px-4 py-2 rounded-full text-sm font-medium transition-colors"
                      style={{ background: cat.bgColor, color: cat.color }}
                    >
                      {cat.name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <>
                <p className="text-sm text-gray-500 mb-6">
                  Found{" "}
                  <span className="font-semibold text-gray-800">
                    {filteredResults.length}
                  </span>{" "}
                  results for{" "}
                  <span className="font-semibold text-gray-800">"{query}"</span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                  {filteredResults.map((article) => (
                    <NewsCard
                      key={article.id}
                      article={article}
                      variant="default"
                    />
                  ))}
                </div>
              </>
            )}
          </>
        )}

        {!query && (
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#C41E3A] rounded-full" />
              <h2
                className="text-xl font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Latest Stories
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {newsArticles.slice(0, 9).map((article) => (
                <NewsCard
                  key={article.id}
                  article={article}
                  variant="default"
                />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center">
          <div className="w-8 h-8 border-4 border-[#C41E3A] border-t-transparent rounded-full animate-spin" />
        </div>
      }
    >
      <SearchResults />
    </Suspense>
  );
}
