"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { canOptimize } from "@/lib/images";
import Pagination from "@/components/admin/Pagination";
import { uploadFiles } from "@/components/admin/MediaPicker";
import { useAdmin, useLoad } from "@/components/admin/AdminContext";
import { Button, Card, ConfirmDialog, EmptyState, ErrorState, Field, inputClass, LoadingState, Modal, PageHeader, SearchInput, useDebounced } from "@/components/admin/ui";
import { api, qs } from "@/lib/client-api";
import { enDate, formatBytes } from "@/lib/format";
import type { MediaItem, Paginated } from "@/types";

const PER_PAGE = 48;

export default function MediaPage() {
  const { toast } = useAdmin();
  const [search, setSearch] = useState("");
  const q = useDebounced(search);
  const [page, setPage] = useState(1);
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selected, setSelected] = useState<string[]>([]);
  const [uploading, setUploading] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [detail, setDetail] = useState<MediaItem | null>(null);
  const [alt, setAlt] = useState("");
  const [name, setName] = useState("");
  const [confirm, setConfirm] = useState<string[] | null>(null);
  const [busy, setBusy] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const list = useLoad(() => api<Paginated<MediaItem> & { totalSize: number }>(`/api/admin/media${qs({ q, page, limit: PER_PAGE })}`), [q, page]);
  const items = list.data?.items ?? [];

  const upload = async (files: FileList | File[] | null) => {
    const arr = Array.from(files ?? []);
    if (!arr.length) return;
    setUploading(true);
    try {
      const created = await uploadFiles(arr);
      toast(`${created.length} file(s) uploaded`);
      setPage(1);
      list.reload();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const open = (m: MediaItem) => {
    setDetail(m);
    setAlt(m.alt);
    setName(m.name);
  };

  const absUrl = (u: string) => (u.startsWith("http") ? u : `${window.location.origin}${u}`);
  const copy = async (u: string) => {
    try {
      await navigator.clipboard.writeText(absUrl(u));
      toast("URL copied");
    } catch {
      toast("Could not copy — select the URL manually", "error");
    }
  };

  const saveDetail = async () => {
    if (!detail) return;
    setBusy(true);
    try {
      await api(`/api/admin/media/${detail.id}`, { method: "PATCH", json: { alt, name } });
      toast("Saved");
      setDetail(null);
      list.reload();
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  };

  const remove = async (ids: string[]) => {
    setBusy(true);
    try {
      await Promise.all(ids.map((id) => api(`/api/admin/media/${id}`, { method: "DELETE" })));
      toast(`${ids.length} file(s) deleted`);
      setConfirm(null);
      setDetail(null);
      setSelected([]);
      list.reload();
    } catch (e) {
      toast((e as Error).message, "error");
      list.reload();
    } finally {
      setBusy(false);
    }
  };

  const toggle = (id: string) => setSelected((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  return (
    <div
      className="flex-1 flex flex-col h-full"
      onDragOver={(e) => {
        e.preventDefault();
        setDragging(true);
      }}
      onDragLeave={(e) => e.currentTarget === e.target && setDragging(false)}
      onDrop={(e) => {
        e.preventDefault();
        setDragging(false);
        upload(e.dataTransfer.files);
      }}
    >
      <PageHeader
        title="Media Library"
        subtitle={list.data ? `${list.data.total} files · ${formatBytes(list.data.totalSize)} used` : "Loading…"}
        actions={
          <>
            <SearchInput
              value={search}
              onChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              placeholder="Search file name or alt text…"
            />
            <div className="flex border border-gray-200 rounded-lg overflow-hidden text-[11px]">
              {(["grid", "list"] as const).map((v) => (
                <button key={v} onClick={() => setView(v)} className={`px-2.5 py-1.5 capitalize ${view === v ? "bg-gray-900 text-white" : "bg-white text-gray-600"}`}>
                  {v}
                </button>
              ))}
            </div>
            {selected.length > 0 && (
              <Button variant="danger" onClick={() => setConfirm(selected)}>
                Delete {selected.length}
              </Button>
            )}
            <Button loading={uploading} onClick={() => fileRef.current?.click()}>
              Upload
            </Button>
            <input ref={fileRef} type="file" accept="image/*" multiple className="hidden" onChange={(e) => upload(e.target.files)} />
          </>
        }
      />

      <div className="flex-1 overflow-auto p-4 relative">
        {dragging && (
          <div className="absolute inset-2 z-20 border-2 border-dashed border-[#C41E3A] bg-red-50/90 rounded-xl flex items-center justify-center text-sm font-semibold text-[#C41E3A] pointer-events-none">
            Drop images to upload
          </div>
        )}
        {list.error ? (
          <ErrorState message={list.error} onRetry={list.reload} />
        ) : list.loading && !list.data ? (
          <LoadingState />
        ) : items.length === 0 ? (
          <EmptyState message="No media yet — drag images here or click Upload." />
        ) : view === "grid" ? (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-6 gap-3">
            {items.map((m) => (
              <div key={m.id} className={`group relative bg-white rounded-lg overflow-hidden border ${selected.includes(m.id) ? "border-[#C41E3A] ring-2 ring-[#C41E3A]" : "border-gray-100"} shadow-sm`}>
                <button onClick={() => open(m)} className="relative block w-full aspect-video bg-gray-100">
                  <Image src={m.url} unoptimized={!canOptimize(m.url)} alt={m.alt || m.name} fill className="object-cover" sizes="200px" />
                </button>
                <input type="checkbox" checked={selected.includes(m.id)} onChange={() => toggle(m.id)} className="absolute top-1.5 left-1.5 z-10" aria-label="Select" />
                <div className="px-2 py-1.5">
                  <p className="text-[10px] font-medium text-gray-800 truncate">{m.name}</p>
                  <p className="text-[9px] text-gray-400">
                    {m.width ? `${m.width}×${m.height} · ` : ""}
                    {m.size ? formatBytes(m.size) : "external"}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <Card className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider text-left">
                  <th className="px-3 py-2.5 w-8"></th>
                  <th className="px-3 py-2.5">File</th>
                  <th className="px-3 py-2.5 hidden md:table-cell">Dimensions</th>
                  <th className="px-3 py-2.5 hidden md:table-cell">Size</th>
                  <th className="px-3 py-2.5 hidden lg:table-cell">Uploaded</th>
                  <th className="px-3 py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {items.map((m) => (
                  <tr key={m.id} className="hover:bg-gray-50">
                    <td className="px-3 py-2"><input type="checkbox" checked={selected.includes(m.id)} onChange={() => toggle(m.id)} aria-label="Select" /></td>
                    <td className="px-3 py-2">
                      <div className="flex items-center gap-2">
                        <div className="relative w-12 h-8 rounded overflow-hidden bg-gray-100 flex-shrink-0">
                          <Image src={m.url} unoptimized={!canOptimize(m.url)} alt="" fill className="object-cover" sizes="48px" />
                        </div>
                        <span className="text-[11px] text-gray-800 truncate max-w-[200px]">{m.name}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2 text-[11px] text-gray-500 hidden md:table-cell">{m.width ? `${m.width}×${m.height}` : "—"}</td>
                    <td className="px-3 py-2 text-[11px] text-gray-500 hidden md:table-cell">{m.size ? formatBytes(m.size) : "—"}</td>
                    <td className="px-3 py-2 text-[11px] text-gray-500 hidden lg:table-cell">{enDate(m.uploadedAt)} · {m.uploadedBy}</td>
                    <td className="px-3 py-2 text-right text-[10px] font-medium space-x-3 whitespace-nowrap">
                      <button onClick={() => copy(m.url)} className="text-emerald-600 hover:underline">Copy URL</button>
                      <button onClick={() => open(m)} className="text-blue-600 hover:underline">Edit</button>
                      <button onClick={() => setConfirm([m.id])} className="text-red-600 hover:underline">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>

      {list.data && list.data.total > PER_PAGE && (
        <Pagination page={page} totalPages={list.data.totalPages} totalItems={list.data.total} perPage={PER_PAGE} label="files" onPageChange={setPage} />
      )}

      {detail && (
        <Modal
          title="Media details"
          size="lg"
          onClose={() => setDetail(null)}
          footer={
            <>
              <Button variant="ghost" className="!text-red-600 mr-auto" onClick={() => setConfirm([detail.id])}>Delete</Button>
              <Button variant="secondary" onClick={() => setDetail(null)}>Close</Button>
              <Button loading={busy} onClick={saveDetail}>Save</Button>
            </>
          }
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="relative aspect-video bg-gray-100 rounded-lg overflow-hidden">
              <Image src={detail.url} unoptimized={!canOptimize(detail.url)} alt={detail.alt || detail.name} fill className="object-contain" sizes="400px" />
            </div>
            <div className="space-y-3">
              <Field label="File name">
                <input className={inputClass} value={name} onChange={(e) => setName(e.target.value)} />
              </Field>
              <Field label="Alt text" hint="Describes the image for screen readers and SEO">
                <input className={inputClass} value={alt} onChange={(e) => setAlt(e.target.value)} />
              </Field>
              <Field label="URL">
                <div className="flex gap-1.5">
                  <input readOnly className={`${inputClass} font-mono text-[10px]`} value={detail.url} onFocus={(e) => e.target.select()} />
                  <Button variant="secondary" onClick={() => copy(detail.url)}>Copy</Button>
                </div>
              </Field>
              <dl className="text-[10px] text-gray-500 grid grid-cols-2 gap-1">
                <dt>Type</dt><dd className="text-gray-800">{detail.type || "—"}</dd>
                <dt>Dimensions</dt><dd className="text-gray-800">{detail.width ? `${detail.width} × ${detail.height}` : "—"}</dd>
                <dt>Size</dt><dd className="text-gray-800">{detail.size ? formatBytes(detail.size) : "—"}</dd>
                <dt>Uploaded</dt><dd className="text-gray-800">{enDate(detail.uploadedAt)} by {detail.uploadedBy}</dd>
              </dl>
            </div>
          </div>
        </Modal>
      )}

      {confirm && (
        <ConfirmDialog
          title={`Delete ${confirm.length} file(s)?`}
          message="Files are removed from storage. Articles that still use them will show a broken image."
          confirmLabel="Delete"
          loading={busy}
          onConfirm={() => remove(confirm)}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
