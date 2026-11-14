"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { canOptimize } from "@/lib/images";
import Pagination from "@/components/admin/Pagination";
import { useAdmin, useLoad } from "@/components/admin/AdminContext";
import { Badge, Button, ConfirmDialog, EmptyState, ErrorState, LoadingState, Modal, PageHeader, SearchInput, useDebounced, inputClass } from "@/components/admin/ui";
import { api, qs } from "@/lib/client-api";
import { enDateTime } from "@/lib/format";
import type { Comment, Paginated } from "@/types";

type Counts = { all: number; pending: number; approved: number; spam: number };
const PER_PAGE = 20;
const TABS: { key: string; label: string; countKey: keyof Counts }[] = [
  { key: "", label: "All", countKey: "all" },
  { key: "pending", label: "Pending", countKey: "pending" },
  { key: "approved", label: "Approved", countKey: "approved" },
  { key: "spam", label: "Spam", countKey: "spam" },
];

export default function CommentsPage() {
  const { toast, refreshCounts } = useAdmin();
  const [status, setStatus] = useState("pending");
  const [search, setSearch] = useState("");
  const q = useDebounced(search);
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState<string[]>([]);
  const [busy, setBusy] = useState(false);
  const [replyTo, setReplyTo] = useState<Comment | null>(null);
  const [reply, setReply] = useState("");
  const [confirm, setConfirm] = useState<null | { ids?: string[]; allPending?: boolean; action: string; title: string }>(null);

  const list = useLoad(
    () => api<Paginated<Comment> & { counts: Counts }>(`/api/admin/comments${qs({ status, q, page, limit: PER_PAGE })}`),
    [status, q, page],
  );
  const items = list.data?.items ?? [];
  const allSelected = items.length > 0 && items.every((c) => selected.includes(c.id));

  const done = (msg: string) => {
    toast(msg);
    setSelected([]);
    setConfirm(null);
    list.reload();
    refreshCounts();
  };

  const setOne = async (c: Comment, s: Comment["status"]) => {
    try {
      await api(`/api/admin/comments/${c.id}`, { method: "PATCH", json: { status: s } });
      done(s === "approved" ? "Comment approved" : s === "spam" ? "Marked as spam" : "Moved to pending");
    } catch (e) {
      toast((e as Error).message, "error");
    }
  };

  const bulk = async (action: string, opts: { ids?: string[]; allPending?: boolean }) => {
    setBusy(true);
    try {
      const r = await api<{ affected: number }>("/api/admin/comments/bulk", { method: "POST", json: { action, ...opts } });
      done(`${r.affected} comment(s) updated`);
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  };

  const deleteOne = async (id: string) => {
    setBusy(true);
    try {
      await api(`/api/admin/comments/${id}`, { method: "DELETE" });
      done("Comment deleted");
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  };

  const sendReply = async () => {
    if (!replyTo) return;
    setBusy(true);
    try {
      await api(`/api/admin/comments/${replyTo.id}`, { method: "PATCH", json: { reply } });
      setReplyTo(null);
      done(reply ? "Reply published (comment approved)" : "Reply removed");
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      <PageHeader
        title="Comments"
        subtitle={list.data ? `${list.data.counts.pending} awaiting moderation` : "Loading…"}
        actions={
          <>
            <SearchInput
              value={search}
              onChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              placeholder="Search name, email or text…"
            />
            {!!list.data?.counts.pending && (
              <Button onClick={() => setConfirm({ allPending: true, action: "approve", title: `Approve all ${list.data!.counts.pending} pending comments?` })}>
                Approve all pending
              </Button>
            )}
          </>
        }
      />

      <div className="px-4 pt-3 flex flex-wrap items-center gap-1.5">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => {
              setStatus(t.key);
              setPage(1);
              setSelected([]);
            }}
            className={`px-3 py-1 rounded-full text-[11px] font-medium border ${
              status === t.key ? "bg-gray-900 text-white border-gray-900" : "bg-white text-gray-600 border-gray-200 hover:bg-gray-50"
            }`}
          >
            {t.label} <span className="opacity-60">{list.data?.counts[t.countKey] ?? ""}</span>
          </button>
        ))}
        {selected.length > 0 && (
          <div className="flex items-center gap-1.5 ml-auto px-2 py-1 bg-red-50 border border-red-200 rounded-lg">
            <span className="text-[11px] font-medium text-red-700 mr-1">{selected.length} selected</span>
            <Button variant="ghost" className="!px-2 !py-0.5" disabled={busy} onClick={() => bulk("approve", { ids: selected })}>Approve</Button>
            <Button variant="ghost" className="!px-2 !py-0.5" disabled={busy} onClick={() => bulk("spam", { ids: selected })}>Spam</Button>
            <Button variant="ghost" className="!px-2 !py-0.5 !text-red-600" disabled={busy} onClick={() => setConfirm({ ids: selected, action: "delete", title: `Delete ${selected.length} comment(s)?` })}>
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
        ) : items.length === 0 ? (
          <EmptyState message="No comments here." />
        ) : (
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 divide-y divide-gray-50">
            <div className="px-4 py-2 flex items-center gap-2 text-[10px] text-gray-500">
              <input type="checkbox" checked={allSelected} onChange={() => setSelected(allSelected ? [] : items.map((c) => c.id))} aria-label="Select all" />
              Select all on this page
            </div>
            {items.map((c) => (
              <div key={c.id} className="px-4 py-3 flex gap-3">
                <input type="checkbox" className="mt-1" checked={selected.includes(c.id)} onChange={() => setSelected((s) => (s.includes(c.id) ? s.filter((x) => x !== c.id) : [...s, c.id]))} aria-label="Select" />
                <div className="relative w-8 h-8 rounded-full overflow-hidden flex-shrink-0 bg-gray-100">
                  <Image src={c.avatar} unoptimized={!canOptimize(c.avatar)} alt="" fill className="object-cover" sizes="32px" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 flex-wrap">
                    <span className="text-xs font-semibold text-gray-900">{c.name}</span>
                    <span className="text-[10px] text-gray-400">{c.email}</span>
                    <Badge color={c.status === "approved" ? "green" : c.status === "spam" ? "red" : "amber"}>{c.status}</Badge>
                    <span className="text-[10px] text-gray-400 ml-auto">{enDateTime(c.date)}</span>
                  </div>
                  <p className="text-xs text-gray-700 mt-1 leading-relaxed whitespace-pre-line">{c.content}</p>
                  {c.articleSlug && (
                    <Link href={`/news/${c.articleSlug}#comments`} target="_blank" className="text-[10px] text-blue-600 hover:underline mt-1 inline-block">
                      on: {c.articleTitle}
                    </Link>
                  )}
                  {c.reply && (
                    <div className="mt-2 pl-3 border-l-2 border-[#C41E3A] text-[11px] text-gray-600">
                      <span className="font-semibold text-gray-800">{c.repliedBy}:</span> {c.reply}
                    </div>
                  )}
                  <div className="flex gap-3 mt-2 text-[10px] font-medium">
                    {c.status !== "approved" && (
                      <button onClick={() => setOne(c, "approved")} className="text-emerald-600 hover:underline">Approve</button>
                    )}
                    {c.status === "approved" && (
                      <button onClick={() => setOne(c, "pending")} className="text-amber-600 hover:underline">Unapprove</button>
                    )}
                    {c.status !== "spam" && (
                      <button onClick={() => setOne(c, "spam")} className="text-gray-500 hover:underline">Spam</button>
                    )}
                    <button
                      onClick={() => {
                        setReplyTo(c);
                        setReply(c.reply);
                      }}
                      className="text-blue-600 hover:underline"
                    >
                      {c.reply ? "Edit reply" : "Reply"}
                    </button>
                    <button onClick={() => setConfirm({ ids: [c.id], action: "delete-one", title: "Delete this comment?" })} className="text-red-600 hover:underline">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {list.data && list.data.total > PER_PAGE && (
        <Pagination page={page} totalPages={list.data.totalPages} totalItems={list.data.total} perPage={PER_PAGE} label="comments" onPageChange={setPage} />
      )}

      {replyTo && (
        <Modal
          title={`Reply to ${replyTo.name}`}
          onClose={() => setReplyTo(null)}
          footer={
            <>
              <Button variant="secondary" onClick={() => setReplyTo(null)}>Cancel</Button>
              <Button loading={busy} onClick={sendReply}>{reply ? "Publish reply" : "Remove reply"}</Button>
            </>
          }
        >
          <p className="text-[11px] text-gray-500 mb-2 p-2 bg-gray-50 rounded">&ldquo;{replyTo.content}&rdquo;</p>
          <textarea rows={4} className={`${inputClass} resize-none`} value={reply} onChange={(e) => setReply(e.target.value)} placeholder="আপনার উত্তর লিখুন…" />
          <p className="text-[10px] text-gray-400 mt-1">Replying approves the comment. The reply appears under it on the article page.</p>
        </Modal>
      )}

      {confirm && (
        <ConfirmDialog
          title={confirm.title}
          message={confirm.action.startsWith("delete") ? "Deleted comments cannot be recovered." : "All pending comments will become visible on the site."}
          confirmLabel={confirm.action.startsWith("delete") ? "Delete" : "Approve all"}
          danger={confirm.action.startsWith("delete")}
          loading={busy}
          onConfirm={() =>
            confirm.action === "delete-one" ? deleteOne(confirm.ids![0]) : bulk(confirm.action, { ids: confirm.ids, allPending: confirm.allPending })
          }
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
