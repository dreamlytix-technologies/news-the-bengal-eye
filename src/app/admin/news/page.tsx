"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { newsArticles, categories } from "@/lib/data";
import Pagination from "@/components/admin/Pagination";

const authors = [...new Set(newsArticles.map((a) => a.author))];

export default function AdminNewsPage() {
  const [search, setSearch] = useState("");
  const [filterCategory, setFilterCategory] = useState("all");
  const [filterStatus, setFilterStatus] = useState("all");
  const [filterAuthor, setFilterAuthor] = useState("all");
  const [selected, setSelected] = useState<string[]>([]);
  const [page, setPage] = useState(1);
  const [articles, setArticles] = useState(newsArticles);
  const [deleteTarget, setDeleteTarget] = useState<string | null>(null);
  const [showBulkDelete, setShowBulkDelete] = useState(false);

  const filtered = articles.filter((a) => {
    const matchSearch =
      !search ||
      a.title.toLowerCase().includes(search.toLowerCase()) ||
      a.author.toLowerCase().includes(search.toLowerCase());
    const matchCat =
      filterCategory === "all" || a.category.slug === filterCategory;
    const matchAuthor = filterAuthor === "all" || a.author === filterAuthor;
    const matchStatus =
      filterStatus === "all" ||
      (filterStatus === "published" && !a.isBreaking && !a.isFeatured) ||
      (filterStatus === "breaking" && a.isBreaking) ||
      (filterStatus === "featured" && a.isFeatured);
    return matchSearch && matchCat && matchAuthor && matchStatus;
  });

  const perPage = 50;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const toggleSelect = (id: string) => {
    setSelected((prev) =>
      prev.includes(id) ? prev.filter((s) => s !== id) : [...prev, id],
    );
  };

  const selectAll = () => {
    setSelected(
      filtered.length === selected.length ? [] : filtered.map((a) => a.id),
    );
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 flex items-center justify-between sticky top-0 z-10 flex-shrink-0">
        <div>
          <h1
            className="text-base font-bold text-gray-900"
            style={{ fontFamily: "var(--font-playfair)" }}
          >
            All Articles
          </h1>
          <p className="text-[10px] text-gray-500 mt-0.5">
            {articles.length} total articles
          </p>
        </div>
        <div className="flex items-center gap-2 flex-wrap">
          {selected.length > 0 && (
            <div className="flex items-center gap-2 px-3 py-1.5 bg-red-50 border border-red-200 rounded-lg">
              <span className="text-xs font-medium text-red-700">
                {selected.length} selected
              </span>
              <button className="text-xs text-red-600 hover:underline" onClick={() => setShowBulkDelete(true)}>
                Delete
              </button>
            </div>
          )}
          <Link
            href="/admin/news/create"
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#C41E3A] text-white text-xs font-medium rounded-lg hover:bg-[#9B1530] transition-colors"
          >
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 4v16m8-8H4"
              />
            </svg>
            New Article
          </Link>
        </div>
      </div>

      {/* Table area - scrollable */}
      <div className="flex-1 overflow-auto p-4 pb-4">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-[5]">
                <tr>
                  <th className="px-3 py-2.5 text-left w-8">
                    <input
                      type="checkbox"
                      checked={
                        selected.length === filtered.length &&
                        filtered.length > 0
                      }
                      onChange={selectAll}
                      className="rounded border-gray-300 text-[#C41E3A] focus:ring-gray-300"
                    />
                  </th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                    Article
                  </th>
                  <th className="px-3 py-2.5 text-left hidden md:table-cell">
                    <select
                      value={filterCategory}
                      onChange={(e) => {
                        setFilterCategory(e.target.value);
                        setPage(1);
                      }}
                      className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider bg-transparent border border-gray-200 rounded px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-gray-300 cursor-pointer"
                    >
                      <option value="all">All Categories</option>
                      {categories.map((c) => (
                        <option key={c.slug} value={c.slug}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </th>
                  <th className="px-3 py-2.5 text-left hidden lg:table-cell">
                    <select
                      value={filterAuthor}
                      onChange={(e) => {
                        setFilterAuthor(e.target.value);
                        setPage(1);
                      }}
                      className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider bg-transparent border border-gray-200 rounded px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-gray-300 cursor-pointer"
                    >
                      <option value="all">All Authors</option>
                      {authors.map((a) => (
                        <option key={a} value={a}>
                          {a}
                        </option>
                      ))}
                    </select>
                  </th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden lg:table-cell">
                    Date
                  </th>
                  <th className="px-3 py-2.5 text-center">
                    <select
                      value={filterStatus}
                      onChange={(e) => {
                        setFilterStatus(e.target.value);
                        setPage(1);
                      }}
                      className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider bg-transparent border border-gray-200 rounded px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-gray-300 cursor-pointer"
                    >
                      <option value="all">All Status</option>
                      <option value="published">Published</option>
                      <option value="breaking">Breaking</option>
                      <option value="featured">Featured</option>
                    </select>
                  </th>
                  <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.map((a) => (
                  <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-3 py-2.5">
                      <input
                        type="checkbox"
                        checked={selected.includes(a.id)}
                        onChange={() => toggleSelect(a.id)}
                        className="rounded border-gray-300 text-[#C41E3A] focus:ring-gray-300"
                      />
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-3">
                        <div className="relative w-10 h-8 rounded overflow-hidden flex-shrink-0 hidden sm:block">
                          <Image
                            src={a.image}
                            alt={a.title}
                            fill
                            className="object-cover"
                            sizes="40px"
                          />
                        </div>
                        <div>
                          <p
                            className="text-[11px] font-semibold text-gray-900 line-clamp-1 leading-snug max-w-xs"
                            style={{ fontFamily: "var(--font-playfair)" }}
                          >
                            {a.title}
                          </p>
                          <p className="text-[9px] text-gray-400 mt-0.5">
                            /{a.slug}
                          </p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 hidden md:table-cell">
                      <span
                        className="text-[10px] font-bold px-2 py-0.5 rounded-full"
                        style={{
                          color: a.category.color,
                          background: a.category.bgColor,
                        }}
                      >
                        {a.category.name}
                      </span>
                    </td>
                    <td className="px-3 py-2.5 text-[11px] text-gray-600 hidden lg:table-cell">
                      {a.author}
                    </td>
                    <td className="px-3 py-2.5 text-[11px] text-gray-500 hidden lg:table-cell">
                      {a.date}
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <div className="flex items-center justify-center gap-1 flex-wrap">
                        {a.isBreaking && (
                          <span className="text-[9px] bg-red-100 text-red-700 font-bold px-1.5 py-0.5 rounded">
                            BREAKING
                          </span>
                        )}
                        {a.isFeatured && (
                          <span className="text-[9px] bg-amber-100 text-amber-700 font-bold px-1.5 py-0.5 rounded">
                            FEATURED
                          </span>
                        )}
                        {!a.isBreaking && !a.isFeatured && (
                          <span className="text-[9px] bg-green-100 text-green-700 font-bold px-1.5 py-0.5 rounded">
                            Published
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center justify-end gap-0.5">
                        <Link
                          href={`/news/${a.slug}`}
                          className="p-1 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                          title="View"
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                            />
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                            />
                          </svg>
                        </Link>
                        <Link
                          href={`/admin/news/edit/${a.id}`}
                          className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Edit"
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
                            />
                          </svg>
                        </Link>
                        <button
                          className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          title="Delete"
                          onClick={() => setDeleteTarget(a.id)}
                        >
                          <svg
                            className="w-3.5 h-3.5"
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                            />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <Pagination page={page} totalPages={totalPages} totalItems={filtered.length} perPage={perPage} label="articles" onPageChange={setPage} />

      {/* Single delete modal */}
      {deleteTarget && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl max-w-sm w-full mx-4 p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-2">Delete Article?</h3>
            <p className="text-xs text-gray-600 mb-4 line-clamp-2">
              {articles.find((a) => a.id === deleteTarget)?.title}
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setDeleteTarget(null)}
                className="text-sm text-gray-600 hover:bg-gray-100 rounded-lg px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setArticles((prev) => prev.filter((a) => a.id !== deleteTarget));
                  setSelected((prev) => prev.filter((s) => s !== deleteTarget));
                  setDeleteTarget(null);
                }}
                className="bg-red-600 text-white text-sm rounded-lg px-4 py-2"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Bulk delete modal */}
      {showBulkDelete && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center">
          <div className="bg-white rounded-2xl max-w-sm w-full mx-4 p-6">
            <h3 className="text-sm font-bold text-gray-900 mb-2">
              Delete {selected.length} articles?
            </h3>
            <p className="text-xs text-gray-600 mb-4">
              This action cannot be undone.
            </p>
            <div className="flex items-center justify-end gap-2">
              <button
                onClick={() => setShowBulkDelete(false)}
                className="text-sm text-gray-600 hover:bg-gray-100 rounded-lg px-4 py-2"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  setArticles((prev) => prev.filter((a) => !selected.includes(a.id)));
                  setSelected([]);
                  setShowBulkDelete(false);
                }}
                className="bg-red-600 text-white text-sm rounded-lg px-4 py-2"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
