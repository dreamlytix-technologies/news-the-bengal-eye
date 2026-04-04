"use client";

import { useState } from "react";
import Link from "next/link";
import { categories } from "@/lib/data";

export default function CreateArticlePage() {
  const [form, setForm] = useState({
    title: "",
    slug: "",
    category: "",
    excerpt: "",
    content: "",
    author: "",
    tags: "",
    metaTitle: "",
    metaDescription: "",
    status: "draft",
    isFeatured: false,
    isBreaking: false,
    scheduledAt: "",
  });
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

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
    <div className="flex-1">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link
              href="/admin/news"
              className="text-gray-400 hover:text-gray-700 transition-colors"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            </Link>
            <div>
              <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                New Article
              </h1>
              <p className="text-xs text-gray-500">Create and publish a new news article</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {saved && (
              <span className="flex items-center gap-1.5 text-green-600 text-xs font-medium">
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
                Saved!
              </span>
            )}
            <button
              onClick={() => handleSave("draft")}
              disabled={saving}
              className="px-4 py-2 border border-gray-200 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors disabled:opacity-60"
            >
              Save Draft
            </button>
            <button
              onClick={() => handleSave("published")}
              disabled={saving || !form.title || !form.category || !form.content}
              className="flex items-center gap-2 px-4 py-2 bg-[#C41E3A] text-white text-sm font-medium rounded-lg hover:bg-[#9B1530] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {saving ? (
                <div className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
              ) : (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              )}
              Publish Now
            </button>
          </div>
        </div>
      </div>

      <div className="p-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Main editor */}
          <div className="lg:col-span-2 space-y-5">
            {/* Title */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <input
                type="text"
                placeholder="Article headline..."
                value={form.title}
                onChange={(e) => handleTitleChange(e.target.value)}
                className="w-full text-xl font-bold text-gray-900 placeholder-gray-300 border-0 focus:outline-none resize-none"
                style={{ fontFamily: "var(--font-playfair)" }}
              />
              {form.slug && (
                <div className="mt-2 flex items-center gap-2 text-xs text-gray-400">
                  <span>URL:</span>
                  <span className="text-[#C41E3A] font-mono">/news/{form.slug}</span>
                  <button
                    onClick={() => {
                      const custom = prompt("Edit slug:", form.slug);
                      if (custom) setForm((f) => ({ ...f, slug: generateSlug(custom) }));
                    }}
                    className="text-gray-400 hover:text-gray-700 transition-colors"
                  >
                    ✏️
                  </button>
                </div>
              )}
            </div>

            {/* Excerpt */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <label className="block text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                Excerpt / Summary *
              </label>
              <textarea
                rows={3}
                placeholder="Write a compelling 1-2 sentence summary of the article (used in cards and SEO)..."
                value={form.excerpt}
                onChange={(e) => setForm((f) => ({ ...f, excerpt: e.target.value }))}
                className="w-full text-sm text-gray-700 placeholder-gray-300 border-0 focus:outline-none resize-none leading-relaxed"
              />
              <p className="text-xs text-gray-400 mt-1">{form.excerpt.length} / 300 characters</p>
            </div>

            {/* Content editor */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
              <div className="border-b border-gray-100 px-4 py-2.5 bg-gray-50 flex items-center gap-1 flex-wrap">
                <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider mr-2">
                  Content
                </label>
                {[
                  { label: "B", title: "Bold" },
                  { label: "I", title: "Italic" },
                  { label: "U", title: "Underline" },
                  { label: "H2", title: "Heading 2" },
                  { label: "H3", title: "Heading 3" },
                  { label: "Q", title: "Blockquote" },
                  { label: "🔗", title: "Link" },
                  { label: "📷", title: "Image" },
                  { label: "≡", title: "List" },
                ].map((btn) => (
                  <button
                    key={btn.label}
                    title={btn.title}
                    className="px-2.5 py-1 text-xs font-medium text-gray-600 hover:bg-gray-200 rounded transition-colors"
                  >
                    {btn.label}
                  </button>
                ))}
              </div>
              <textarea
                rows={18}
                placeholder="Write your article content here. Use HTML tags for formatting:&#10;&#10;<h2>Section Heading</h2>&#10;<p>Your paragraph text...</p>&#10;<strong>Bold text</strong>"
                value={form.content}
                onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                className="w-full p-5 text-sm text-gray-700 placeholder-gray-300 border-0 focus:outline-none resize-none leading-relaxed font-mono"
              />
              <div className="px-4 py-2 bg-gray-50 border-t border-gray-100 flex items-center justify-between">
                <p className="text-xs text-gray-400">{form.content.length} characters</p>
                <p className="text-xs text-gray-400">
                  ~{Math.ceil(form.content.split(" ").length / 200)} min read
                </p>
              </div>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Publish box */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
                Publish Settings
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Status</label>
                  <select
                    value={form.status}
                    onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                  >
                    <option value="draft">Draft</option>
                    <option value="published">Published</option>
                    <option value="scheduled">Scheduled</option>
                  </select>
                </div>

                {form.status === "scheduled" && (
                  <div>
                    <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                      Schedule Date & Time
                    </label>
                    <input
                      type="datetime-local"
                      value={form.scheduledAt}
                      onChange={(e) => setForm((f) => ({ ...f, scheduledAt: e.target.value }))}
                      className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                    />
                  </div>
                )}

                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">Author</label>
                  <input
                    type="text"
                    placeholder="Author name"
                    value={form.author}
                    onChange={(e) => setForm((f) => ({ ...f, author: e.target.value }))}
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                  />
                </div>

                <div className="flex items-center justify-between py-2 border-t border-gray-100">
                  <label className="text-sm text-gray-700 cursor-pointer">Featured Article</label>
                  <button
                    onClick={() => setForm((f) => ({ ...f, isFeatured: !f.isFeatured }))}
                    className={`relative w-10 h-5 rounded-full transition-colors ${
                      form.isFeatured ? "bg-[#C41E3A]" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                        form.isFeatured ? "translate-x-5" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between py-2 border-t border-gray-100">
                  <label className="text-sm text-gray-700 cursor-pointer">Breaking News</label>
                  <button
                    onClick={() => setForm((f) => ({ ...f, isBreaking: !f.isBreaking }))}
                    className={`relative w-10 h-5 rounded-full transition-colors ${
                      form.isBreaking ? "bg-[#C41E3A]" : "bg-gray-300"
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-transform ${
                        form.isBreaking ? "translate-x-5" : "translate-x-0.5"
                      }`}
                    />
                  </button>
                </div>
              </div>
            </div>

            {/* Category */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
                Category *
              </h3>
              <div className="space-y-2">
                {categories.map((cat) => (
                  <label
                    key={cat.slug}
                    className={`flex items-center gap-3 p-2.5 rounded-lg cursor-pointer transition-colors ${
                      form.category === cat.slug ? "ring-2" : "hover:bg-gray-50"
                    }`}
                    style={form.category === cat.slug ? { outline: `2px solid ${cat.color}`, background: cat.bgColor } : {}}
                  >
                    <input
                      type="radio"
                      name="category"
                      value={cat.slug}
                      checked={form.category === cat.slug}
                      onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                      className="sr-only"
                    />
                    <span
                      className="w-3 h-3 rounded-full flex-shrink-0"
                      style={{ background: cat.color }}
                    />
                    <span className="text-sm font-medium" style={form.category === cat.slug ? { color: cat.color } : { color: '#374151' }}>
                      {cat.name}
                    </span>
                    <span className="text-xs text-gray-400 ml-auto">{cat.articleCount}</span>
                  </label>
                ))}
              </div>
            </div>

            {/* Featured image */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
                Featured Image
              </h3>
              {imagePreview ? (
                <div className="relative">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="w-full aspect-video object-cover rounded-lg"
                  />
                  <button
                    onClick={() => setImagePreview(null)}
                    className="absolute top-2 right-2 w-7 h-7 bg-black/60 text-white rounded-full flex items-center justify-center hover:bg-black/80 transition-colors text-xs"
                  >
                    ✕
                  </button>
                </div>
              ) : (
                <label className="flex flex-col items-center justify-center w-full aspect-video border-2 border-dashed border-gray-200 rounded-lg cursor-pointer hover:border-[#C41E3A] hover:bg-red-50 transition-colors">
                  <svg className="w-8 h-8 text-gray-300 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                  <p className="text-xs text-gray-400 text-center">
                    Click to upload<br />
                    <span className="text-[10px]">JPG, PNG, WebP up to 5MB</span>
                  </p>
                  <input type="file" accept="image/*" className="sr-only" onChange={handleImageChange} />
                </label>
              )}
              <p className="text-xs text-gray-400 mt-2">Recommended: 1200 × 675px (16:9)</p>
            </div>

            {/* Tags */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <h3 className="text-sm font-bold text-gray-900 mb-3" style={{ fontFamily: "var(--font-playfair)" }}>
                Tags
              </h3>
              <input
                type="text"
                placeholder="politics, dhaka, economy (comma separated)"
                value={form.tags}
                onChange={(e) => setForm((f) => ({ ...f, tags: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
              />
              {form.tags && (
                <div className="flex flex-wrap gap-1.5 mt-2">
                  {form.tags
                    .split(",")
                    .map((t) => t.trim())
                    .filter(Boolean)
                    .map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 bg-gray-100 text-gray-600 text-xs rounded-full"
                      >
                        #{tag}
                      </span>
                    ))}
                </div>
              )}
            </div>

            {/* SEO */}
            <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-center gap-2 mb-4">
                <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
                <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                  SEO Settings
                </h3>
              </div>

              {/* Google preview */}
              {form.title && (
                <div className="p-3 bg-gray-50 rounded-lg mb-3 border border-gray-200">
                  <p className="text-[11px] text-gray-400 mb-1 font-medium">Google Preview</p>
                  <p className="text-sm text-blue-700 font-medium truncate">
                    {form.metaTitle || form.title}
                  </p>
                  <p className="text-[11px] text-green-700 truncate">
                    thebengaleye.in/news/{form.slug}
                  </p>
                  <p className="text-[11px] text-gray-600 line-clamp-2 mt-0.5">
                    {form.metaDescription || form.excerpt || "No meta description set."}
                  </p>
                </div>
              )}

              <div className="space-y-3">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Meta Title
                  </label>
                  <input
                    type="text"
                    value={form.metaTitle}
                    onChange={(e) => setForm((f) => ({ ...f, metaTitle: e.target.value }))}
                    maxLength={70}
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C41E3A]"
                  />
                  <p className="text-[10px] text-gray-400 mt-0.5 text-right">
                    {form.metaTitle.length}/70
                  </p>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Meta Description
                  </label>
                  <textarea
                    rows={3}
                    value={form.metaDescription}
                    onChange={(e) =>
                      setForm((f) => ({ ...f, metaDescription: e.target.value.slice(0, 160) }))
                    }
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C41E3A] resize-none"
                  />
                  <p
                    className={`text-[10px] mt-0.5 text-right ${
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
