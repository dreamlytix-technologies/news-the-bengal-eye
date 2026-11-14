"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { canOptimize } from "@/lib/images";
import Pagination from "@/components/admin/Pagination";
import { useAdmin, useLoad } from "@/components/admin/AdminContext";
import { Badge, Button, ConfirmDialog, EmptyState, ErrorState, LoadingState, PageHeader, SearchInput, StatusBadge, useDebounced } from "@/components/admin/ui";
import { api, qs } from "@/lib/client-api";
import { enDate } from "@/lib/format";
import type { Category, NewsArticle, Paginated } from "@/types";

const PER_PAGE = 20;
const selectClass =
  "text-[10px] font-semibold text-gray-600 bg-white border border-gray-200 rounded px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-gray-300 cursor-pointer";

export default function AdminNewsPage() {
  const { can, toast } = useAdmin();
  const [search, setSearch] = useState("");
  const q = useDebounced(search);
  const [category, setCategory] = useState("");
  const [status, setStatus] = useState("");
  const [author, setAuthor] = useState("");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [confirmDelete, setConfirmDelete] = useState<string[] | null>(null);
  const [busy, setBusy] = useState(false);

  const cats = useLoad(() => api<{ items: Category[] }>("/api/admin/categories"), []);
  const list = useLoad(
    () =>
      api<Paginated<NewsArticle> & { authors: string[] }>(
        `/api/admin/articles${qs({ q, category, status, author, page, limit: PER_PAGE })}`,
      ),
    [q, category, status, author, page],
  );
  const items = list.data?.items ?? [];

  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));
  const allSelected = items.length > 0 && items.every((a) => selected.includes(a.id));

  const bulk = async (action: string, ids = selected) => {
    setBusy(true);
    try {
      const r = await api<{ affected: number }>("/api/admin/articles/bulk", { method: "POST", json: { action, ids } });
      toast(`${r.affected} article(s) updated`);
      setSelected([]);
      setConfirmDelete(null);
      list.reload();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  };

  const resetPage = <T,>(fn: (v: T) => void) => (v: T) => {
    fn(v);
    setPage(1);
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      <PageHeader
        title="All Articles"
        subtitle={list.data ? `${list.data.total} articles` : "Loading…"}
        actions={
          <>
            <SearchInput value={search} onChange={resetPage(setSearch)} placeholder="Search title, author or slug…" />
            {can("articles") && (
              <Link href="/admin/news/create" className="px-3 py-1.5 bg-[#C41E3A] text-white text-xs font-medium rounded-lg hover:bg-[#9B1530]">
                + New Article
              </Link>
            )}
          </>
        }
      />

      <div className="px-4 pt-3 flex flex-wrap items-center gap-2">
        <select value={category} onChange={(e) => resetPage(setCategory)(e.target.value)} className={selectClass} aria-label="Category">
          <option value="">All categories</option>
          {cats.data?.items.map((c) => (
            <option key={c.id} value={c.slug}>
              {c.name}
            </option>
          ))}
        </select>
        <select value={status} onChange={(e) => resetPage(setStatus)(e.target.value)} className={selectClass} aria-label="Status">
          <option value="">All statuses</option>
          <option value="published">Published</option>
          <option value="draft">Draft</option>
          <option value="scheduled">Scheduled</option>
          <option value="breaking">Breaking</option>
          <option value="featured">Featured</option>
        </select>
        <select value={author} onChange={(e) => resetPage(setAuthor)(e.target.value)} className={selectClass} aria-label="Author">
          <option value="">All authors</option>
          {list.data?.authors.map((a) => (
            <option key={a} value={a}>
              {a}
            </option>
          ))}
        </select>

        {selected.length > 0 && (
          <div className="flex items-center gap-1.5 ml-auto px-2 py-1 bg-red-50 border border-red-200 rounded-lg flex-wrap">
            <span className="text-[11px] font-medium text-red-700 mr-1">{selected.length} selected</span>
            {can("publish") && (
              <>
                <Button variant="ghost" className="!px-2 !py-0.5" onClick={() => bulk("publish")} disabled={busy}>Publish</Button>
                <Button variant="ghost" className="!px-2 !py-0.5" onClick={() => bulk("draft")} disabled={busy}>Unpublish</Button>
                <Button variant="ghost" className="!px-2 !py-0.5" onClick={() => bulk("feature")} disabled={busy}>Feature</Button>
                <Button variant="ghost" className="!px-2 !py-0.5" onClick={() => bulk("breaking")} disabled={busy}>Breaking</Button>
                <Button variant="ghost" className="!px-2 !py-0.5" onClick={() => bulk("unbreaking")} disabled={busy}>Un-break</Button>
              </>
            )}
            <Button variant="ghost" className="!px-2 !py-0.5 !text-red-600" onClick={() => setConfirmDelete(selected)} disabled={busy}>
              Delete
            </Button>
          </div>
        )}
      </div>

      <div className="flex-1 overflow-auto p-4">
        {list.error ? (
          <ErrorState message={list.error} onRetry={list.reload} />
        ) : list.loading && !list.data ? (
          <LoadingState />
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider text-left">
                    <th className="px-3 py-2.5 w-8">
                      <input
                        type="checkbox"
                        checked={allSelected}
                        onChange={() => setSelected(allSelected ? [] : items.map((a) => a.id))}
                        aria-label="Select all"
                      />
                    </th>
                    <th className="px-3 py-2.5">Article</th>
                    <th className="px-3 py-2.5 hidden md:table-cell">Category</th>
                    <th className="px-3 py-2.5 hidden lg:table-cell">Author</th>
                    <th className="px-3 py-2.5 hidden lg:table-cell">Date</th>
                    <th className="px-3 py-2.5 hidden sm:table-cell text-right">Views</th>
                    <th className="px-3 py-2.5 text-center">Status</th>
                    <th className="px-3 py-2.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {items.map((a) => (
                    <tr key={a.id} className="hover:bg-gray-50 transition-colors">
                      <td className="px-3 py-2.5">
                        <input type="checkbox" checked={selected.includes(a.id)} onChange={() => toggle(a.id)} aria-label="Select" />
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center gap-3">
                          <div className="relative w-12 h-8 rounded overflow-hidden flex-shrink-0 hidden sm:block">
                            <Image src={a.image} unoptimized={!canOptimize(a.image)} alt="" fill className="object-cover" sizes="48px" />
                          </div>
                          <div className="min-w-0">
                            <Link href={`/admin/news/edit/${a.id}`} className="text-[12px] font-semibold text-gray-900 line-clamp-1 max-w-xs hover:text-[#C41E3A]">
                              {a.title}
                            </Link>
                            <p className="text-[9px] text-gray-400 mt-0.5 truncate max-w-xs">/news/{a.slug}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-3 py-2.5 hidden md:table-cell">
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap" style={{ color: a.category.color, background: a.category.bgColor }}>
                          {a.category.name}
                        </span>
                      </td>
                      <td className="px-3 py-2.5 text-[11px] text-gray-600 hidden lg:table-cell whitespace-nowrap">{a.author}</td>
                      <td className="px-3 py-2.5 text-[11px] text-gray-500 hidden lg:table-cell whitespace-nowrap">{enDate(a.date)}</td>
                      <td className="px-3 py-2.5 text-[11px] text-gray-500 hidden sm:table-cell text-right tabular-nums">{a.views.toLocaleString("en-IN")}</td>
                      <td className="px-3 py-2.5 text-center">
                        <div className="flex items-center justify-center gap-1 flex-wrap">
                          <StatusBadge status={a.status} />
                          {a.isBreaking && <Badge color="red">Breaking</Badge>}
                          {a.isFeatured && <Badge color="amber">Featured</Badge>}
                        </div>
                      </td>
                      <td className="px-3 py-2.5">
                        <div className="flex items-center justify-end gap-2 text-[10px] font-medium">
                          {a.status !== "draft" && (
                            <Link href={`/news/${a.slug}`} target="_blank" className="text-emerald-600 hover:underline">
                              View
                            </Link>
                          )}
                          <Link href={`/admin/news/edit/${a.id}`} className="text-blue-600 hover:underline">
                            Edit
                          </Link>
                          <button onClick={() => setConfirmDelete([a.id])} className="text-red-600 hover:underline">
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {items.length === 0 && <EmptyState message="No articles match these filters." />}
            </div>
          </div>
        )}
      </div>

      {list.data && (
        <Pagination page={page} totalPages={list.data.totalPages} totalItems={list.data.total} perPage={PER_PAGE} label="articles" onPageChange={setPage} />
      )}

      {confirmDelete && (
        <ConfirmDialog
          title={`Delete ${confirmDelete.length} article${confirmDelete.length > 1 ? "s" : ""}?`}
          message={
            confirmDelete.length === 1
              ? `"${items.find((a) => a.id === confirmDelete[0])?.title}" and its comments will be permanently deleted.`
              : "The selected articles and their comments will be permanently deleted."
          }
          confirmLabel="Delete"
          loading={busy}
          onConfirm={() => bulk("delete", confirmDelete)}
          onCancel={() => setConfirmDelete(null)}
        />
      )}
    </div>
  );
}
