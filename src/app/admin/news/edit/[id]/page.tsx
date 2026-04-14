"use client";

import { use, useState } from "react";
import Link from "next/link";
import { newsArticles, categories } from "@/lib/data";
import RichTextEditor from "@/components/admin/RichTextEditor";

export default function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const article = newsArticles.find((a) => a.id === id);

  if (!article) {
    return (
      <div className="flex-1 flex items-center justify-center h-full">
        <div className="text-center">
          <h1 className="text-lg font-bold text-gray-900 mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
            Article not found
          </h1>
          <p className="text-xs text-gray-500 mb-4">The article you are looking for does not exist.</p>
          <Link
            href="/admin/news"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-[#C41E3A] text-white text-xs font-medium rounded-lg hover:bg-[#9B1530] transition-colors"
          >
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
            </svg>
            Back to Articles
          </Link>
        </div>
      </div>
    );
  }

  const [form, setForm] = useState({
    title: article.title,
    slug: article.slug,
    category: article.category.slug,
    excerpt: article.excerpt,
    content: article.content,
    author: article.author,
    tags: article.tags.join(", "),
    metaTitle: article.metaTitle || "",
    metaDescription: article.metaDescription || "",
    status: "published",
    isFeatured: article.isFeatured,
    isBreaking: article.isBreaking,
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(article.image);

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9\s-]/g, "")
      .replace(/\s+/g, "-")
      .trim();
  };

  const handleTitleChange = (value: string) => {
    setForm((f) => ({
      ...f,
      title: value,
      slug: generateSlug(value),
      metaTitle: value,
    }));
  };

  const handleSave = async (status: string) => {
    setSaving(true);
    await new Promise((r) => setTimeout(r, 1000));
    setForm((f) => ({ ...f, status }));
    setSaving(false);
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const url = URL.createObjectURL(file);
      setImagePreview(url);
    }
  };

  const charLeft = 160 - form.metaDescription.length;

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10 flex-shrink-0">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Link
              href="/admin/news"
              className="text-gray-400 hover:text-gray-700 transition-colors"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div>
              <h1 className="text-base font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                Edit Article
              </h1>
              <p className="text-[10px] text-gray-500">Edit and update article</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {saved && (
              <span className="flex items-center gap-1 text-green-600 text-[10px] font-medium">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Saved!
              </span>
            )}
            <button
              onClick={() => handleSave("draft")}
              disabled={saving}
              className="px-3 py-1.5 border border-gray-200 text-gray-700 text-xs font-medium rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-60"
            >
              Save Draft
            </button>
            <button
              onClick={() => handleSave("published")}
              disabled={saving || !form.title || !form.category || !form.content}
              className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C41E3A] text-white text-xs font-medium rounded-lg hover:bg-[#9B1530] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <div className="w-3.5 h-3.5 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
              Update
            </button>
          </div>
        </div>
      </div>

      {/* Content area - scrollable */}
      <div className="flex-1 overflow-auto p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {/* Main editor */}
          <div className="lg:col-span-2 flex flex-col gap-3">
            {/* Title */}
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <input
                type="text"
                placeholder="Article headline..."
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full text-sm font-bold text-gray-900 placeholder-gray-300 border-0 focus:outline-none resize-none"
                style={{ fontFamily: "var(--font-playfair)" }}
              />
              {form.slug && (
                <div className="mt-1.5 flex items-center gap-2 text-[10px] text-gray-400">
                  <span>URL:</span>
                  <span className="text-[#C41E3A] font-mono">/news/{form.slug}</span>
                  <button
                    onClick={() => {
                      const custom = prompt("Edit slug:", form.slug);
                      if (custom) setForm((f) => ({ ...f, slug: generateSlug(custom) }));
                    }}
                    className="text-gray-400 hover:text-gray-700 transition-colors text-[10px]"
                  >
                    edit
                  </button>
                </div>
              )}
            </div>

            {/* Excerpt */}
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <label className="block text-[10px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                Excerpt / Summary *
              </label>
              <textarea
                rows={2}
                placeholder="Write a compelling 1-2 sentence summary..."
                value={form.excerpt}
                onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
                className="w-full text-xs text-gray-700 placeholder-gray-300 border-0 focus:outline-none resize-none leading-relaxed"
              />
              <p className="text-[9px] text-gray-400 mt-1">{form.excerpt.length} / 300</p>
            </div>

            {/* Content editor */}
            <div className="flex-1 flex flex-col">
            <RichTextEditor
              content={form.content}
              onChange={(html) => setForm((f) => ({ ...f, content: html }))}
            />
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-3">
            {/* Publish box */}
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <h3 className="text-xs font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
                Publish Settings
              </h3>
              <div className="space-y-2.5">
                <div>
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                    className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Category *</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                    className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                  >
                    <option value="">Select category</option>
                    {categories.map((cat) => (
                      <option key={cat.slug} value={cat.slug}>{cat.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">Author</label>
                  <input
                    type="text"
                    placeholder="Author name"
                    value={form.author}
                    onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
                    className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                  />
                </div>

                <div className="flex items-center justify-between py-1.5 border-t border-gray-100">
                  <label className="text-xs text-gray-700 cursor-pointer">Featured Article</label>
                  <button
                    onClick={() => setForm((f) => ({ ...f, isFeatured: !f.isFeatured }))}
                    className={`relative w-8 h-4 rounded-full transition-colors ${
                      form.isFeatured ? "bg-[#C41E3A]" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform ${
                        form.isFeatured ? "translate-x-4" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between py-1.5 border-t border-gray-100">
                  <label className="text-xs text-gray-700 cursor-pointer">Breaking News</label>
                  <button
                    onClick={() => setForm((f) => ({ ...f, isBreaking: !f.isBreaking }))}
                    className={`relative w-8 h-4 rounded-full transition-colors ${
                      form.isBreaking ? "bg-[#C41E3A]" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-3 h-3 bg-white rounded-full shadow transition-transform ${
                        form.isBreaking ? "translate-x-4" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Featured image */}
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <h3 className="text-xs font-bold text-gray-900 mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                Featured Image
              </h3>
              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full aspect-video object-cover rounded-md"
                  />
                  <button
                    onClick={() => setImagePreview(null)}
                    className="absolute top-1.5 right-1.5 w-5 h-5 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black/80 transition-colors text-[10px]"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full aspect-[21/9] border-2 border-dashed border-gray-200 rounded-md cursor-pointer hover:border-[#C41E3A] hover:bg-red-50 transition-colors">
                  <svg className="w-6 h-6 text-gray-300 mb-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-[10px] text-gray-400 text-center">
                    Click to upload
                  </p>
                  <input type="file" accept="image/*" className="sr-only" onChange={handleImageChange} />
                </label>
              )}
              <p className="text-[9px] text-gray-400 mt-1.5">Recommended: 1200 x 675px (16:9)</p>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <h3 className="text-xs font-bold text-gray-900 mb-2" style={{ fontFamily: "var(--font-playfair)" }}>
                Tags
              </h3>
              <input
                type="text"
                placeholder="politics, economy (comma separated)"
                value={form.tags}
                onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
                className="w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
              />
              {form.tags && (
                <div className="flex flex-wrap gap-1 mt-1.5">
                  {form.tags
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .map((tag) => (
                      <span
                        key={tag}
                        className="px-1.5 py-0.5 bg-gray-100 text-gray-600 text-[10px] rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                </div>
              )}
            </div>

            {/* SEO */}
            <div className="bg-white rounded-lg p-3 shadow-sm border border-gray-100">
              <div className="flex items-center gap-1.5 mb-3">
                <svg className="w-3.5 h-3.5 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <h3 className="text-xs font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                  SEO Settings
                </h3>
              </div>

              {/* Google preview */}
              {form.title && (
                <div className="p-2.5 bg-gray-50 rounded-md mb-2.5 border border-gray-200">
                  <p className="text-[9px] text-gray-400 mb-1 font-medium">Google Preview</p>
                  <p className="text-xs text-blue-700 font-medium truncate">
                    {form.metaTitle || form.title}
                  </p>
                  <p className="text-[9px] text-green-700 truncate">
                    thebengaleye.in/news/{form.slug}
                  </p>
                  <p className="text-[9px] text-gray-600 line-clamp-2 mt-0.5">
                    {form.metaDescription || form.excerpt || "No meta description set."}
                  </p>
                </div>
              )}

              <div className="space-y-2.5">
                <div>
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={form.metaTitle}
                    onChange={(e) => setForm((f) => ({ ...f, metaTitle: e.target.value }))}
                    maxLength={70}
                    className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300"
                  />
                  <p className="text-[9px] text-gray-400 mt-0.5 text-right">
                    {form.metaTitle.length}/70
                  </p>
                </div>
                <div>
                  <label className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                    Meta Description
                  </label>
                  <textarea
                    rows={2}
                    value={form.metaDescription}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, metaDescription: e.target.value.slice(0, 160) }))
                    }
                    className="mt-1 w-full px-2.5 py-1.5 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300 resize-none"
                  />
                  <p
                    className={`text-[9px] mt-0.5 text-right ${
                      charLeft < 20 ? "text-amber-500" : "text-gray-400"
                    }`}
                  >
                    {charLeft} chars remaining
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
