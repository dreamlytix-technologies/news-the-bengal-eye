"use client";

import { useState } from "react";
import Link from "next/link";
import { useAdmin, useLoad } from "@/components/admin/AdminContext";
import { Button, Card, ConfirmDialog, EmptyState, ErrorState, Field, inputClass, LoadingState, Modal, PageHeader } from "@/components/admin/ui";
import { api, ClientApiError } from "@/lib/client-api";
import { slugify } from "@/lib/format";
import type { Category } from "@/types";

type Draft = { id?: string; name: string; slug: string; description: string; color: string; bgColor: string; order: number };
const PRESETS = ["#C41E3A", "#16A34A", "#2563EB", "#9333EA", "#EA580C", "#0891B2", "#DB2777", "#CA8A04"];
const empty: Draft = { name: "", slug: "", description: "", color: "#C41E3A", bgColor: "#FEF2F2", order: 0 };

/** Very light tint of a colour for the badge background. */
function tint(hex: string) {
  const n = parseInt(hex.slice(1, 7), 16);
  const mix = (c: number) => Math.round(c + (255 - c) * 0.9).toString(16).padStart(2, "0");
  return `#${mix(n >> 16)}${mix((n >> 8) & 255)}${mix(n & 255)}`;
}

export default function CategoriesPage() {
  const { can, toast } = useAdmin();
  const editable = can("categories");
  const list = useLoad(() => api<{ items: Category[] }>("/api/admin/categories"), []);
  const [draft, setDraft] = useState<Draft | null>(null);
  const [saving, setSaving] = useState(false);
  const [del, setDel] = useState<Category | null>(null);
  const [moveTo, setMoveTo] = useState("");
  const [delError, setDelError] = useState<string | null>(null);

  const items = list.data?.items ?? [];

  const save = async () => {
    if (!draft) return;
    if (!draft.name.trim()) return toast("Name is required", "error");
    setSaving(true);
    try {
      const json = { ...draft, slug: draft.slug || slugify(draft.name) };
      if (draft.id) await api(`/api/admin/categories/${draft.id}`, { method: "PATCH", json });
      else await api("/api/admin/categories", { method: "POST", json });
      toast(draft.id ? "Category updated" : "Category created");
      setDraft(null);
      list.reload();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setSaving(false);
    }
  };

  const remove = async () => {
    if (!del) return;
    setSaving(true);
    setDelError(null);
    try {
      await api(`/api/admin/categories/${del.id}${moveTo ? `?moveTo=${moveTo}` : ""}`, { method: "DELETE" });
      toast("Category deleted");
      setDel(null);
      list.reload();
    } catch (e) {
      setDelError(e instanceof ClientApiError ? e.message : (e as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const move = async (c: Category, dir: -1 | 1) => {
    const idx = items.findIndex((x) => x.id === c.id);
    const other = items[idx + dir];
    if (!other) return;
    try {
      await Promise.all([
        api(`/api/admin/categories/${c.id}`, { method: "PATCH", json: { order: other.order } }),
        api(`/api/admin/categories/${other.id}`, { method: "PATCH", json: { order: c.order } }),
      ]);
      list.reload();
    } catch (e) {
      toast((e as Error).message, "error");
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      <PageHeader
        title="Categories"
        subtitle={`${items.length} categories · shown in this order in the site menu`}
        actions={editable && <Button onClick={() => setDraft({ ...empty, order: items.length + 1 })}>+ New Category</Button>}
      />
      <div className="flex-1 overflow-auto p-4">
        {list.error ? (
          <ErrorState message={list.error} onRetry={list.reload} />
        ) : list.loading && !list.data ? (
          <LoadingState />
        ) : items.length === 0 ? (
          <EmptyState message="No categories yet." />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
            {items.map((c, i) => (
              <Card key={c.id} className="p-4 flex flex-col gap-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <span className="w-9 h-9 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: c.bgColor, color: c.color }}>
                      {c.name.slice(0, 1)}
                    </span>
                    <div>
                      <h3 className="text-sm font-bold text-gray-900">{c.name}</h3>
                      <p className="text-[10px] text-gray-400 font-mono">/category/{c.slug}</p>
                    </div>
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full" style={{ background: c.bgColor, color: c.color }}>
                    {c.articleCount} articles
                  </span>
                </div>
                <p className="text-[11px] text-gray-500 line-clamp-2 min-h-[2rem]">{c.description || "No description."}</p>
                <div className="flex items-center justify-between pt-2 border-t border-gray-50 text-[10px] font-medium">
                  <div className="flex gap-1">
                    {editable && (
                      <>
                        <button disabled={i === 0} onClick={() => move(c, -1)} className="px-1.5 text-gray-400 hover:text-gray-800 disabled:opacity-30" aria-label="Move up">
                          ↑
                        </button>
                        <button disabled={i === items.length - 1} onClick={() => move(c, 1)} className="px-1.5 text-gray-400 hover:text-gray-800 disabled:opacity-30" aria-label="Move down">
                          ↓
                        </button>
                      </>
                    )}
                  </div>
                  <div className="flex gap-3">
                    <Link href={`/category/${c.slug}`} target="_blank" className="text-emerald-600 hover:underline">
                      View
                    </Link>
                    {editable && (
                      <>
                        <button onClick={() => setDraft({ id: c.id, name: c.name, slug: c.slug, description: c.description, color: c.color, bgColor: c.bgColor, order: c.order })} className="text-blue-600 hover:underline">
                          Edit
                        </button>
                        <button
                          onClick={() => {
                            setDel(c);
                            setMoveTo("");
                            setDelError(null);
                          }}
                          className="text-red-600 hover:underline"
                        >
                          Delete
                        </button>
                      </>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}
      </div>

      {draft && (
        <Modal
          title={draft.id ? "Edit Category" : "New Category"}
          onClose={() => setDraft(null)}
          footer={
            <>
              <Button variant="secondary" onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button loading={saving} onClick={save}>
                Save
              </Button>
            </>
          }
        >
          <div className="space-y-3">
            <Field label="Name *">
              <input
                className={inputClass}
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value, slug: draft.id ? draft.slug : slugify(e.target.value) })}
                placeholder="যেমন: খেলা"
              />
            </Field>
            <Field label="Slug" hint="Used in the URL — keep it short, English is recommended (e.g. sports)">
              <input className={inputClass} value={draft.slug} onChange={(e) => setDraft({ ...draft, slug: e.target.value })} />
            </Field>
            <Field label="Description">
              <textarea rows={2} className={`${inputClass} resize-none`} value={draft.description} onChange={(e) => setDraft({ ...draft, description: e.target.value })} />
            </Field>
            <Field label="Colour">
              <div className="flex items-center gap-2 flex-wrap">
                {PRESETS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => setDraft({ ...draft, color: p, bgColor: tint(p) })}
                    className={`w-6 h-6 rounded-full border-2 ${draft.color.toLowerCase() === p.toLowerCase() ? "border-gray-900" : "border-white shadow"}`}
                    style={{ background: p }}
                    aria-label={p}
                  />
                ))}
                <input type="color" value={draft.color} onChange={(e) => setDraft({ ...draft, color: e.target.value, bgColor: tint(e.target.value) })} className="w-8 h-6" />
                <span className="ml-2 text-[10px] font-bold px-2 py-0.5 rounded-full" style={{ color: draft.color, background: draft.bgColor }}>
                  {draft.name || "Preview"}
                </span>
              </div>
            </Field>
          </div>
        </Modal>
      )}

      {del && (
        <ConfirmDialog
          title={`Delete "${del.name}"?`}
          message={
            del.articleCount > 0
              ? `This category has ${del.articleCount} article(s). Choose where to move them before deleting.`
              : "This category has no articles and will be permanently deleted."
          }
          confirmLabel="Delete"
          loading={saving}
          onConfirm={remove}
          onCancel={() => setDel(null)}
        >
          {del.articleCount > 0 && (
            <select className={`${inputClass} mt-3`} value={moveTo} onChange={(e) => setMoveTo(e.target.value)}>
              <option value="">Move articles to…</option>
              {items
                .filter((c) => c.id !== del.id)
                .map((c) => (
                  <option key={c.id} value={c.id}>
                    {c.name}
                  </option>
                ))}
            </select>
          )}
          {delError && <p className="text-[11px] text-red-600 mt-2">{delError}</p>}
        </ConfirmDialog>
      )}
    </div>
  );
}
