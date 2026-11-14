"use client";

import { useState } from "react";
import Pagination from "@/components/admin/Pagination";
import { useAdmin, useLoad } from "@/components/admin/AdminContext";
import { Badge, Button, Card, ConfirmDialog, EmptyState, ErrorState, Field, inputClass, LoadingState, Modal, PageHeader, SearchInput, useDebounced } from "@/components/admin/ui";
import { api, qs } from "@/lib/client-api";
import { enDate } from "@/lib/format";
import type { Paginated, Subscriber } from "@/types";

type Counts = { all: number; active: number; unsubscribed: number };
const PER_PAGE = 20;

export default function SubscribersPage() {
  const { toast } = useAdmin();
  const [status, setStatus] = useState("");
  const [search, setSearch] = useState("");
  const q = useDebounced(search);
  const [page, setPage] = useState(1);
  const [adding, setAdding] = useState(false);
  const [email, setEmail] = useState("");
  const [busy, setBusy] = useState(false);
  const [del, setDel] = useState<Subscriber | null>(null);

  const list = useLoad(() => api<Paginated<Subscriber> & { counts: Counts }>(`/api/admin/subscribers${qs({ status, q, page, limit: PER_PAGE })}`), [status, q, page]);
  const items = list.data?.items ?? [];
  const counts = list.data?.counts;

  const run = async (fn: () => Promise<unknown>, msg: string) => {
    setBusy(true);
    try {
      await fn();
      toast(msg);
      list.reload();
      return true;
    } catch (e) {
      toast((e as Error).message, "error");
      return false;
    } finally {
      setBusy(false);
    }
  };

  const add = async () => {
    const okd = await run(() => api("/api/admin/subscribers", { method: "POST", json: { email } }), "Subscriber added");
    if (okd) {
      setAdding(false);
      setEmail("");
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full">
      <PageHeader
        title="Newsletter Subscribers"
        subtitle={counts ? `${counts.active} active of ${counts.all}` : "Loading…"}
        actions={
          <>
            <SearchInput
              value={search}
              onChange={(v) => {
                setSearch(v);
                setPage(1);
              }}
              placeholder="Search email…"
            />
            <a href={`/api/admin/subscribers${qs({ status, q, format: "csv" })}`} className="px-3 py-1.5 border border-gray-200 bg-white text-xs font-medium rounded-lg hover:bg-gray-50 text-gray-700">
              Export CSV
            </a>
            <Button onClick={() => setAdding(true)}>+ Add Subscriber</Button>
          </>
        }
      />

      <div className="p-4 pb-0 grid grid-cols-3 gap-3">
        {[
          { label: "Total", v: counts?.all, k: "" },
          { label: "Active", v: counts?.active, k: "active" },
          { label: "Unsubscribed", v: counts?.unsubscribed, k: "unsubscribed" },
        ].map((s) => (
          <button
            key={s.label}
            onClick={() => {
              setStatus(s.k);
              setPage(1);
            }}
            className="text-left"
          >
            <Card className={`p-3 ${status === s.k ? "ring-2 ring-[#C41E3A]" : ""}`}>
              <p className="text-[10px] text-gray-500 uppercase font-semibold">{s.label}</p>
              <p className="text-xl font-bold text-gray-900 tabular-nums">{s.v ?? "–"}</p>
            </Card>
          </button>
        ))}
      </div>

      <div className="flex-1 overflow-auto p-4">
        {list.error ? (
          <ErrorState message={list.error} onRetry={list.reload} />
        ) : list.loading && !list.data ? (
          <LoadingState />
        ) : items.length === 0 ? (
          <EmptyState message="No subscribers found." />
        ) : (
          <Card className="overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider text-left">
                  <th className="px-4 py-2.5">Email</th>
                  <th className="px-4 py-2.5 hidden sm:table-cell">Subscribed</th>
                  <th className="px-4 py-2.5">Status</th>
                  <th className="px-4 py-2.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {items.map((s) => (
                  <tr key={s.id} className="hover:bg-gray-50">
                    <td className="px-4 py-2.5 text-xs text-gray-800">{s.email}</td>
                    <td className="px-4 py-2.5 text-[11px] text-gray-500 hidden sm:table-cell">{enDate(s.subscribedAt)}</td>
                    <td className="px-4 py-2.5">
                      <Badge color={s.status === "active" ? "green" : "gray"}>{s.status}</Badge>
                    </td>
                    <td className="px-4 py-2.5 text-right text-[10px] font-medium space-x-3">
                      <button
                        onClick={() =>
                          run(
                            () => api(`/api/admin/subscribers/${s.id}`, { method: "PATCH", json: { status: s.status === "active" ? "unsubscribed" : "active" } }),
                            s.status === "active" ? "Unsubscribed" : "Re-activated",
                          )
                        }
                        className="text-blue-600 hover:underline"
                      >
                        {s.status === "active" ? "Unsubscribe" : "Re-activate"}
                      </button>
                      <button onClick={() => setDel(s)} className="text-red-600 hover:underline">
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Card>
        )}
      </div>

      {list.data && list.data.total > PER_PAGE && (
        <Pagination page={page} totalPages={list.data.totalPages} totalItems={list.data.total} perPage={PER_PAGE} label="subscribers" onPageChange={setPage} />
      )}

      {adding && (
        <Modal
          title="Add Subscriber"
          size="sm"
          onClose={() => setAdding(false)}
          footer={
            <>
              <Button variant="secondary" onClick={() => setAdding(false)}>Cancel</Button>
              <Button loading={busy} onClick={add}>Add</Button>
            </>
          }
        >
          <Field label="Email address">
            <input type="email" autoFocus className={inputClass} value={email} onChange={(e) => setEmail(e.target.value)} onKeyDown={(e) => e.key === "Enter" && add()} />
          </Field>
        </Modal>
      )}

      {del && (
        <ConfirmDialog
          title="Delete subscriber?"
          message={`${del.email} will be removed permanently. To keep a record, unsubscribe instead.`}
          confirmLabel="Delete"
          loading={busy}
          onConfirm={async () => {
            if (await run(() => api(`/api/admin/subscribers/${del.id}`, { method: "DELETE" }), "Subscriber deleted")) setDel(null);
          }}
          onCancel={() => setDel(null)}
        />
      )}
    </div>
  );
}
