"use client";

import { useState } from "react";
import { categories } from "@/lib/data";

export default function AdminCategoriesPage() {
  const [cats, setCats] = useState([...categories]);
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState<string | null>(null);
  const [form, setForm] = useState({
    name: "",
    slug: "",
    color: "#C41E3A",
    description: "",
  });

  const generateSlug = (name: string) =>
    name.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editId) {
      setCats((prev) =>
        prev.map((c) =>
          c.slug === editId
            ? { ...c, name: form.name, slug: form.slug, color: form.color, description: form.description }
            : c
        )
      );
      setEditId(null);
    } else {
      setCats((prev) => [
        ...prev,
        {
          slug: form.slug,
          name: form.name,
          color: form.color,
          bgColor: form.color + "1A",
          description: form.description,
          articleCount: 0,
        },
      ]);
    }
    setForm({ name: "", slug: "", color: "#C41E3A", description: "" });
    setShowForm(false);
  };

  const handleEdit = (cat: typeof categories[0]) => {
    setForm({ name: cat.name, slug: cat.slug, color: cat.color, description: cat.description });
    setEditId(cat.slug);
    setShowForm(true);
  };

  const handleDelete = (slug: string) => {
    if (confirm("Delete this category? Articles will need to be reassigned.")) {
      setCats((prev) => prev.filter((c) => c.slug !== slug));
    }
  };

  return (
    <div className="flex-1">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10 flex items-center justify-between">
        <div>
          <h1 className="text-base font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
            Categories
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">{cats.length} categories total</p>
        </div>
        <button
          onClick={() => {
            setShowForm(true);
            setEditId(null);
            setForm({ name: "", slug: "", color: "#C41E3A", description: "" });
          }}
          className="flex items-center gap-2 px-4 py-2 bg-[#C41E3A] text-white text-sm font-medium rounded-lg hover:bg-[#9B1530] transition-colors"
        >
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          Add Category
        </button>
      </div>

      <div className="p-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 lg:gap-6">
          {/* Category list */}
          <div className="lg:col-span-2 space-y-3">
            {cats.map((cat) => (
              <div
                key={cat.slug}
                className="bg-white rounded-xl p-5 shadow-sm border border-gray-100 flex items-center gap-3 group hover:shadow-md transition-shadow"
              >
                {/* Color indicator */}
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center flex-shrink-0 text-white font-bold text-lg"
                  style={{ background: cat.color }}
                >
                  {cat.name[0]}
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                      {cat.name}
                    </h3>
                    <span
                      className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                      style={{ color: cat.color, background: cat.bgColor }}
                    >
                      {cat.articleCount} articles
                    </span>
                  </div>
                  <p className="text-xs text-gray-500 mt-0.5 truncate">{cat.description}</p>
                  <p className="text-[10px] text-gray-400 mt-1 font-mono">/category/{cat.slug}</p>
                </div>

                {/* Actions */}
                <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleEdit(cat)}
                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                    title="Edit"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                    </svg>
                  </button>
                  <button
                    onClick={() => handleDelete(cat.slug)}
                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                    title="Delete"
                  >
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Form */}
          {showForm && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-fit sticky top-24">
              <h3 className="font-bold text-gray-900 mb-5 text-base" style={{ fontFamily: "var(--font-playfair)" }}>
                {editId ? "Edit Category" : "New Category"}
              </h3>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Category Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) =>
                      setForm((f) => ({
                        ...f,
                        name: e.target.value,
                        slug: generateSlug(e.target.value),
                      }))
                    }
                    placeholder="e.g. Business"
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Slug
                  </label>
                  <div className="mt-1 flex items-center gap-1">
                    <span className="text-xs text-gray-400 px-2 py-2 bg-gray-50 border border-r-0 border-gray-200 rounded-l-lg">
                      /category/
                    </span>
                    <input
                      type="text"
                      value={form.slug}
                      onChange={(e) => setForm((f) => ({ ...f, slug: e.target.value }))}
                      className="flex-1 px-3 py-2 border border-gray-200 rounded-r-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Description
                  </label>
                  <textarea
                    rows={2}
                    value={form.description}
                    onChange={(e) => setForm((f) => ({ ...f, description: e.target.value }))}
                    placeholder="Brief description..."
                    className="mt-1 w-full px-3 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-1 focus:ring-gray-300 resize-none"
                  />
                </div>
                <div>
                  <label className="text-xs font-semibold text-gray-500 uppercase tracking-wider">
                    Color
                  </label>
                  <div className="mt-1 flex items-center gap-3">
                    <input
                      type="color"
                      value={form.color}
                      onChange={(e) => setForm((f) => ({ ...f, color: e.target.value }))}
                      className="w-10 h-10 rounded-lg border border-gray-200 cursor-pointer"
                    />
                    <div className="flex gap-2">
                      {["#DC2626", "#2563EB", "#7C3AED", "#D97706", "#059669", "#DB2777"].map((c) => (
                        <button
                          key={c}
                          type="button"
                          onClick={() => setForm((f) => ({ ...f, color: c }))}
                          className={`w-6 h-6 rounded-full transition-transform hover:scale-110 ${
                            form.color === c ? "ring-2 ring-offset-1 ring-gray-400" : ""
                          }`}
                          style={{ background: c }}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                {/* Preview */}
                {form.name && (
                  <div className="p-3 bg-gray-50 rounded-lg">
                    <p className="text-[10px] text-gray-400 mb-1.5">Preview</p>
                    <span
                      className="text-xs font-bold px-2.5 py-1 rounded-full"
                      style={{ color: form.color, background: form.color + "1A" }}
                    >
                      {form.name}
                    </span>
                  </div>
                )}

                <div className="flex gap-2 pt-2">
                  <button
                    type="submit"
                    className="flex-1 py-2.5 bg-[#C41E3A] text-white text-sm font-medium rounded-lg hover:bg-[#9B1530] transition-colors"
                  >
                    {editId ? "Update" : "Create Category"}
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2.5 border border-gray-200 text-gray-600 text-sm rounded-lg hover:bg-gray-50 transition-colors"
                  >
                    Cancel
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* Stats card when form is hidden */}
          {!showForm && (
            <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100 h-fit">
              <h3 className="font-bold text-gray-900 mb-4 text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                Category Stats
              </h3>
              <div className="space-y-3">
                {cats.map((cat) => {
                  const pct = Math.round((cat.articleCount / cats.reduce((s, c) => s + c.articleCount, 0)) * 100);
                  return (
                    <div key={cat.slug}>
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-medium text-gray-700">{cat.name}</span>
                        <span className="text-gray-500">{pct}%</span>
                      </div>
                      <div className="w-full bg-gray-100 rounded-full h-2">
                        <div
                          className="h-2 rounded-full"
                          style={{ width: `${pct}%`, background: cat.color }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
