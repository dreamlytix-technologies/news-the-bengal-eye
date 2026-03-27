"use client";

import { use, useState } from "react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NewsCard from "@/components/news/NewsCard";
import Link from "next/link";
import Image from "next/image";
import { getArticleBySlug, getRelatedArticles, getTrendingArticles, mockComments } from "@/lib/data";

export default function NewsPage({ params }: { params: Promise<{ slug: string }> }) {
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
            <h1 className="text-5xl font-black text-gray-200 mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
              404
            </h1>
            <p className="text-gray-600 mb-6">Article not found</p>
            <Link href="/" className="px-6 py-3 bg-[#C41E3A] text-white rounded-lg font-medium hover:bg-[#9B1530] transition-colors">
              Back to Home
            </Link>
          </div>
        </div>
        <Footer />
      </div>
    );
  }

  const related = getRelatedArticles(article, 3);
  const trending = getTrendingArticles(5);
  const articleComments = mockComments.filter((c) => c.newsId === article.id && c.isApproved);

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

      <main className="flex-1 max-w-7xl mx-auto px-4 py-8 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* ── ARTICLE COLUMN ── */}
          <article className="lg:col-span-2">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-xs text-gray-500 mb-4">
              <Link href="/" className="hover:text-[#C41E3A]">
                Home
              </Link>
              <span>›</span>
              <Link href={`/category/${article.category.slug}`} className="hover:text-[#C41E3A]" style={{ color: article.category.color }}>
                {article.category.name}
              </Link>
              <span>›</span>
              <span className="text-gray-400 truncate max-w-[200px]">{article.title.substring(0, 40)}...</span>
            </nav>

            {/* Breaking badge */}
            <div className="flex items-center gap-2 mb-4">
              {article.isBreaking && (
                <span className="px-3 py-1 bg-[#C41E3A] text-white text-xs font-bold uppercase tracking-wider rounded-full breaking-badge">Breaking News</span>
              )}
            </div>

            {/* Title */}
            <h1 className="text-2xl sm:text-3xl lg:text-4xl font-black text-gray-900 leading-tight mb-5" style={{ fontFamily: "var(--font-playfair)" }}>
              {article.title}
            </h1>

            {/* Excerpt */}
            <p className="text-lg text-gray-600 leading-relaxed mb-6 pl-4 border-l-4" style={{ borderColor: article.category.color }}>
              {article.excerpt}
            </p>

            {/* Author + meta bar */}
            <div className="flex items-center gap-4 py-4 border-t border-b border-gray-200 mb-6">
              <Image
                src={article.authorAvatar}
                alt={article.author}
                width={44}
                height={44}
                className="rounded-full object-cover ring-2"
                style={{ ringColor: article.category.color } as React.CSSProperties}
              />
              <div>
                <p className="font-semibold text-sm text-gray-900">{article.author}</p>
                <p className="text-xs text-gray-500">{article.authorBio}</p>
              </div>
              <div className="ml-auto flex items-center gap-4 text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                  <span>{formatDate(article.date)}</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  <span>{article.readTime} min read</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                    />
                  </svg>
                  <span>{article.views.toLocaleString()} views</span>
                </div>
              </div>
            </div>

            {/* Featured image */}
            <div className="relative w-full aspect-video rounded-xl overflow-hidden mb-8 shadow-lg">
              <Image src={article.image} alt={article.title} fill className="object-cover" priority sizes="(max-width: 1024px) 100vw, 66vw" />
            </div>

            {/* Social share */}
            <div className="flex items-center gap-3 mb-8">
              <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mr-1">Share:</span>
              {[
                { label: "Facebook", color: "#1877F2" },
                { label: "Twitter / X", color: "#000000" },
                { label: "WhatsApp", color: "#25D366" },
                { label: "LinkedIn", color: "#0A66C2" },
                { label: "Telegram", color: "#26A5E4" },
              ].map((s) => (
                <button
                  key={s.label}
                  className="px-3 py-1.5 text-white text-xs font-medium rounded-full transition-opacity hover:opacity-80"
                  style={{ background: s.color }}
                >
                  {s.label}
                </button>
              ))}
            </div>

            {/* Article content */}
            <div className="article-content bg-white rounded-xl p-6 sm:p-8 shadow-sm" dangerouslySetInnerHTML={{ __html: article.content }} />

            {/* Tags */}
            <div className="mt-6 flex flex-wrap gap-2">
              <span className="text-xs text-gray-500 font-medium uppercase tracking-wider mr-2 self-center">Tags:</span>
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
            <div className="mt-8 p-6 bg-white rounded-xl shadow-sm flex items-start gap-4">
              <Image src={article.authorAvatar} alt={article.author} width={64} height={64} className="rounded-full object-cover flex-shrink-0" />
              <div>
                <p className="text-xs text-gray-500 uppercase tracking-wider mb-1">Written by</p>
                <h4 className="font-bold text-gray-900 text-lg" style={{ fontFamily: "var(--font-playfair)" }}>
                  {article.author}
                </h4>
                <p className="text-sm text-gray-500 mt-1">{article.authorBio}</p>
              </div>
            </div>

            {/* Comments section */}
            <div className="mt-10">
              <div className="flex items-center gap-3 mb-6">
                <div className="w-1 h-6 bg-[#C41E3A] rounded-full" />
                <h3 className="text-xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                  Comments ({articleComments.length})
                </h3>
              </div>

              {articleComments.length > 0 ? (
                <div className="space-y-4 mb-8">
                  {articleComments.map((c) => (
                    <div key={c.id} className="bg-white rounded-xl p-5 shadow-sm">
                      <div className="flex items-start gap-3">
                        <Image src={c.avatar} alt={c.name} width={40} height={40} className="rounded-full object-cover flex-shrink-0" />
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-semibold text-sm text-gray-900">{c.name}</span>
                            <span className="text-xs text-gray-400">{c.date}</span>
                          </div>
                          <p className="text-sm text-gray-600 mt-1.5 leading-relaxed">{c.content}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="text-sm text-gray-400 mb-6">Be the first to comment on this article.</p>
              )}

              {/* Comment form */}
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h4 className="font-bold text-gray-900 mb-4 text-base" style={{ fontFamily: "var(--font-playfair)" }}>
                  Leave a Comment
                </h4>
                {submitted ? (
                  <div className="py-6 text-center">
                    <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
                      <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    <p className="text-green-700 font-medium text-sm">Thank you! Your comment is awaiting moderation.</p>
                  </div>
                ) : (
                  <form onSubmit={handleCommentSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        placeholder="Your name *"
                        required
                        value={comment.name}
                        onChange={(e) => setComment({ ...comment, name: e.target.value })}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                      />
                      <input
                        type="email"
                        placeholder="Your email *"
                        required
                        value={comment.email}
                        onChange={(e) => setComment({ ...comment, email: e.target.value })}
                        className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                      />
                    </div>
                    <textarea
                      placeholder="Write your comment..."
                      required
                      rows={4}
                      value={comment.content}
                      onChange={(e) => setComment({ ...comment, content: e.target.value })}
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C41E3A] resize-none"
                    />
                    <button type="submit" className="px-6 py-2.5 bg-[#C41E3A] text-white text-sm font-semibold rounded-lg hover:bg-[#9B1530] transition-colors">
                      Post Comment
                    </button>
                  </form>
                )}
              </div>
            </div>
          </article>

          {/* ── SIDEBAR ── */}
          <aside className="space-y-6">
            {/* Trending */}
            <div className="bg-white rounded-xl p-5 shadow-sm">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-1 h-5 bg-[#C41E3A] rounded-full" />
                <h3 className="text-base font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                  Trending
                </h3>
              </div>
              <div>
                {trending.map((t, i) => (
                  <Link key={t.id} href={`/news/${t.slug}`} className="group flex items-start gap-3 py-3 border-b border-gray-100 last:border-0">
                    <span
                      className="text-2xl font-black text-gray-100 leading-none flex-shrink-0 group-hover:text-[#C41E3A] transition-colors"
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
                      <p className="text-[11px] text-gray-400 mt-0.5">{t.views.toLocaleString()} views</p>
                    </div>
                  </Link>
                ))}
              </div>
            </div>

            {/* Ad */}
            <div className="w-full h-64 bg-gradient-to-b from-gray-100 to-gray-200 rounded-xl border border-gray-200 flex items-center justify-center">
              <p className="text-xs text-gray-400 font-medium tracking-wider uppercase text-center">
                Ad Space
                <br />
                300 × 250
              </p>
            </div>

            {/* Related articles */}
            {related.length > 0 && (
              <div className="bg-white rounded-xl p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-4">
                  <div className="w-1 h-5 rounded-full" style={{ background: article.category.color }} />
                  <h3 className="text-base font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                    Related Stories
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

        {/* Related news grid */}
        {related.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <div className="flex items-center gap-3 mb-6">
              <div className="w-1 h-6 bg-[#C41E3A] rounded-full" />
              <h2 className="text-xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                You May Also Like
              </h2>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
              {related.map((r) => (
                <NewsCard key={r.id} article={r} variant="default" />
              ))}
            </div>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
