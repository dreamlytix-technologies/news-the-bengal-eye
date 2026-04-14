"use client";

import { use, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsCard from "@/components/news/NewsCard";
import Link from "next/link";
import Image from "next/image";
import {
  getArticleBySlug,
  getRelatedArticles,
  getTrendingArticles,
  mockComments,
} from "@/lib/data";

export default function NewsPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const article = getArticleBySlug(slug);
  const [comment, setComment] = useState({ name: "", email: "", content: "" });
  const [submitted, setSubmitted] = useState(false);

  if (!article) {
    return (
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <div className="text-center">
            <h1
              className="text-5xl font-black text-gray-200 mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              404
            </h1>
            <p className="text-gray-600 mb-6">Article not found</p>
            <Link
              href="/"
              className="px-6 py-3 bg-[#C41E3A] text-white rounded-lg font-medium hover:bg-[#9B1530] transition-colors"
            >
              Back to Home
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const related = getRelatedArticles(article, 5);
  const trending = getTrendingArticles(5);
  const articleComments = mockComments.filter(
    (c) => c.newsId === article.id && c.isApproved,
  );

  const formatDate = (d: string) =>
    new Date(d).toLocaleDateString("en-BD", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    });

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setComment({ name: "", email: "", content: "" });
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F9F8F6]">
      <Navbar />

      <main className="flex-1 max-w-7xl mx-auto px-4 py-4 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 lg:gap-8">
          {/* ── ARTICLE COLUMN ── */}
          <article className="lg:col-span-2">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4">
              <Link href="/" className="hover:text-[#C41E3A]">
                Home
              </Link>
              <span>›</span>
              <Link
                href={`/category/${article.category.slug}`}
                className="hover:text-[#C41E3A]"
                style={{ color: article.category.color }}
              >
                {article.category.name}
              </Link>
              <span>›</span>
              <span className="text-gray-400 truncate max-w-[200px]">
                {article.title.substring(0, 40)}...
              </span>
            </nav>

            {/* Breaking badge */}
            <div className="flex items-center gap-2 mb-4">
              {article.isBreaking && (
                <span className="px-3 py-1 bg-[#C41E3A] text-white text-xs font-bold uppercase tracking-wider rounded-full breaking-badge">
                  Breaking News
                </span>
              )}
            </div>

            {/* Title */}
            <h1
              className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 leading-tight mb-4"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {article.title}
            </h1>

            {/* Excerpt */}
            <p
              className="text-sm text-gray-600 leading-relaxed mb-5 pl-4 border-l-4"
              style={{ borderColor: article.category.color }}
            >
              {article.excerpt}
            </p>

            {/* Date + Author */}
            <div className="flex items-center gap-3 text-xs text-gray-500 mb-5">
              <span>{formatDate(article.date)}</span>
              <span>·</span>
              <span className="font-medium text-gray-700">
                {article.author}
              </span>
            </div>

            {/* Featured image */}
            <div className="relative w-full aspect-[21/9] rounded-xl overflow-hidden mb-8 shadow-lg">
              <Image
                src={article.image}
                alt={article.title}
                fill
                className="object-cover"
                priority
                sizes="(max-width: 1024px) 100vw, 66vw"
              />
            </div>

            {/* Social share */}
            <div className="flex items-center gap-2 mb-6">
              <span className="text-[10px] text-gray-400 uppercase tracking-wider">
                Share
              </span>
              <a
                href="#"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-[#1877F2] text-white hover:opacity-80 transition-opacity"
                title="Facebook"
              >
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-black text-white hover:opacity-80 transition-opacity"
                title="X"
              >
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-[#25D366] text-white hover:opacity-80 transition-opacity"
                title="WhatsApp"
              >
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                </svg>
              </a>
              <a
                href="#"
                className="w-6 h-6 flex items-center justify-center rounded-full bg-[#0A66C2] text-white hover:opacity-80 transition-opacity"
                title="LinkedIn"
              >
                <svg
                  className="w-3 h-3"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
              </a>
            </div>

            {/* Article content */}
            <div
              className="article-content bg-white rounded-xl p-4 shadow-sm"
              dangerouslySetInnerHTML={{ __html: article.content }}
            />

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mr-2 self-center">
                Tags:
              </span>
              {article.tags.map((tag) => (
                <Link
                  key={tag}
                  href={`/search?q=${encodeURIComponent(tag)}`}
                  className="px-3 py-1 bg-gray-100 text-gray-600 text-xs rounded-full hover:bg-gray-200 transition-colors capitalize"
                >
                  #{tag}
                </Link>
              ))}
            </div>

            {/* Author card */}
            <div className="mt-6 px-4 py-3 bg-white rounded-lg shadow-sm flex items-center gap-3">
              <Image
                src={article.authorAvatar}
                alt={article.author}
                width={36}
                height={36}
                className="rounded-full object-cover flex-shrink-0"
              />
              <div>
                <p className="text-[10px] text-gray-400 uppercase tracking-wider">
                  Written by
                </p>
                <h4
                  className="font-bold text-gray-900 text-sm"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  {article.author}
                </h4>
                <p className="text-xs text-gray-500 mt-0.5">
                  {article.authorBio}
                </p>
              </div>
            </div>

            {/* Comments section */}
            <div className="mt-10 border-t border-gray-200 pt-6">
              <h3
                className="text-sm font-semibold text-gray-900 mb-4"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Comments ({articleComments.length})
              </h3>

              {articleComments.length > 0 ? (
                <div className="space-y-3 mb-6">
                  {articleComments.map((c) => (
                    <div key={c.id} className="flex items-start gap-2.5">
                      <Image
                        src={c.avatar}
                        alt={c.name}
                        width={28}
                        height={28}
                        className="rounded-full object-cover flex-shrink-0 mt-0.5"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-baseline gap-2">
                          <span className="font-medium text-xs text-gray-900">
                            {c.name}
                          </span>
                          <span className="text-[10px] text-gray-400">
                            {c.date}
                          </span>
                        </div>
                        <p className="text-xs text-gray-600 mt-0.5 leading-relaxed">
                          {c.content}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-xs text-gray-400 mb-4">
                  Be the first to comment.
                </p>
              )}

              {/* Comment form */}
              {submitted ? (
                <p className="text-xs text-green-600 font-medium">
                  Comment submitted. Awaiting moderation.
                </p>
              ) : (
                <form
                  onSubmit={handleCommentSubmit}
                  className="flex flex-col gap-2"
                >
                  <div className="flex gap-2">
                    <input
                      type="text"
                      placeholder="Name"
                      value={comment.name}
                      onChange={(e) =>
                        setComment({ ...comment, name: e.target.value })
                      }
                      className="flex-1 px-3 py-2.5 border-b border-gray-200 bg-transparent text-sm focus:outline-none focus:border-gray-400 placeholder:text-gray-400"
                    />
                  </div>
                  <textarea
                    placeholder="Write a comment..."
                    required
                    rows={2}
                    value={comment.content}
                    onChange={(e) =>
                      setComment({ ...comment, content: e.target.value })
                    }
                    className="w-full px-3 py-2.5 border-b border-gray-200 bg-transparent text-sm focus:outline-none focus:border-gray-400 resize-none placeholder:text-gray-400"
                  />
                  <button
                    type="submit"
                    className="self-start px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded hover:bg-gray-800 transition-colors mt-1"
                  >
                    Post
                  </button>
                </form>
              )}
            </div>
          </article>

          {/* ── SIDEBAR ── */}
          <aside className="space-y-6">
            {/* Trending */}
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-[#C41E3A] rounded-full" />
                <h3
                  className="text-base font-bold text-gray-900"
                  style={{ fontFamily: "var(--font-playfair)" }}
                >
                  Trending
                </h3>
              </div>
              <div>
                {trending.map((t, i) => (
                  <Link
                    key={t.id}
                    href={`/news/${t.slug}`}
                    className="group flex items-start gap-3 py-3 border-b border-gray-100 last:border-0"
                  >
                    <span
                      className="text-2xl font-black text-[#C41E3A] leading-none flex-shrink-0"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h4
                        className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug group-hover:text-[#C41E3A] transition-colors"
                        style={{ fontFamily: "var(--font-playfair)" }}
                      >
                        {t.title}
                      </h4>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* You May Also Like */}
            {related.length > 0 && (
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 bg-[#C41E3A] rounded-full" />
                  <h3
                    className="text-base font-bold text-gray-900"
                    style={{ fontFamily: "var(--font-playfair)" }}
                  >
                    You May Also Like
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

      <Footer />
    </div>
  );
}
