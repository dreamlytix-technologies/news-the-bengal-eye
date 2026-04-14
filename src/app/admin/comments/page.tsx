"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { mockComments } from "@/lib/data";
import Pagination from "@/components/admin/Pagination";

export default function AdminCommentsPage() {
  const [comments, setComments] = useState([...mockComments]);
  const [filter, setFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [confirmAction, setConfirmAction] = useState<{ type: "approve" | "delete"; id: string; name: string } | null>(null);
  const [replyTo, setReplyTo] = useState<{ id: string; name: string; content: string } | null>(null);
  const [replyText, setReplyText] = useState("");

  const filtered = comments.filter((c) => {
    if (filter === "all") return true;
    if (filter === "pending") return !c.isApproved;
    if (filter === "approved") return c.isApproved;
    return true;
  });

  const pending = comments.filter((c) => !c.isApproved).length;
  const perPage = 50;
  const totalPages = Math.max(1, Math.ceil(filtered.length / perPage));
  const paginated = filtered.slice((page - 1) * perPage, page * perPage);

  const approve = (id: string) => {
    setComments((prev) => prev.map((c) => (c.id === id ? { ...c, isApproved: true } : c)));
    setConfirmAction(null);
  };

  const remove = (id: string) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
    setConfirmAction(null);
  };

  const approveAll = () =>
    setComments((prev) => prev.map((c) => (!c.isApproved ? { ...c, isApproved: true } : c)));

  return (
    <div className="flex-1 flex flex-col h-full">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-4 py-3 sticky top-0 z-10 flex items-center justify-between flex-shrink-0">
        <div>
          <h1 className="text-base font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
            Comments
          </h1>
          <p className="text-[10px] text-gray-500 mt-0.5">
            {pending > 0 ? (
              <span className="text-amber-600 font-medium">{pending} pending approval</span>
            ) : (
              "All comments reviewed"
            )}
          </p>
        </div>
        {pending > 0 && (
          <button
            onClick={approveAll}
            className="px-3 py-1.5 bg-green-600 text-white text-xs font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            Approve All ({pending})
          </button>
        )}
      </div>

      {/* Table area - scrollable */}
      <div className="flex-1 overflow-auto p-4 pb-0">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200 sticky top-0 z-[5]">
                <tr>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                    User
                  </th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                    Comment
                  </th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden md:table-cell">
                    Article
                  </th>
                  <th className="px-3 py-2.5 text-left text-[10px] font-semibold text-gray-500 uppercase tracking-wider hidden sm:table-cell">
                    Date
                  </th>
                  <th className="px-3 py-2.5 text-center">
                    <select
                      value={filter}
                      onChange={(e) => { setFilter(e.target.value); setPage(1); }}
                      className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider bg-transparent border border-gray-200 rounded px-1.5 py-1 focus:outline-none focus:ring-1 focus:ring-gray-300 cursor-pointer"
                    >
                      <option value="all">All Status</option>
                      <option value="pending">Pending</option>
                      <option value="approved">Approved</option>
                    </select>
                  </th>
                  <th className="px-3 py-2.5 text-right text-[10px] font-semibold text-gray-500 uppercase tracking-wider">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {paginated.map((c) => (
                  <tr
                    key={c.id}
                    className={`hover:bg-gray-50/50 transition-colors ${!c.isApproved ? "bg-amber-50/30" : ""}`}
                  >
                    <td className="px-3 py-2.5">
                      <div className="flex items-center gap-2">
                        <Image
                          src={c.avatar}
                          alt={c.name}
                          width={28}
                          height={28}
                          className="rounded-full object-cover ring-1 ring-gray-100"
                        />
                        <div>
                          <p className="text-[11px] font-semibold text-gray-900">{c.name}</p>
                          <p className="text-[9px] text-gray-400">{c.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2.5 max-w-md">
                      <p className="text-[11px] text-gray-600 leading-relaxed">{c.content}</p>
                    </td>
                    <td className="px-3 py-2.5 hidden md:table-cell">
                      <Link
                        href={`/news/${c.newsId}`}
                        className="text-[11px] text-[#C41E3A] hover:underline line-clamp-2 max-w-[150px] block"
                      >
                        {c.newsTitle}
                      </Link>
                    </td>
                    <td className="px-3 py-2.5 hidden sm:table-cell">
                      <span className="text-[11px] text-gray-400 whitespace-nowrap">{c.date}</span>
                    </td>
                    <td className="px-3 py-2.5 text-center">
                      <span
                        className={`text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${
                          c.isApproved ? "bg-green-100 text-green-700" : "bg-amber-100 text-amber-700"
                        }`}
                      >
                        {c.isApproved ? "Approved" : "Pending"}
                      </span>
                    </td>
                    <td className="px-3 py-2.5">
                      <div className="flex items-center justify-end gap-0.5">
                        {!c.isApproved && (
                          <button
                            onClick={() => setConfirmAction({ type: "approve", id: c.id, name: c.name })}
                            className="p-1 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
                            title="Approve"
                          >
                            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                        )}
                        <button
                          onClick={() => setReplyTo({ id: c.id, name: c.name, content: c.content })}
                          className="p-1 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                          title="Reply"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                          </svg>
                        </button>
                        <button
                          onClick={() => setConfirmAction({ type: "delete", id: c.id, name: c.name })}
                          className="p-1 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded transition-colors"
                          title="Delete"
                        >
                          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                          </svg>
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {filtered.length === 0 && (
            <div className="py-10 text-center">
              <svg className="w-10 h-10 text-gray-200 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
              </svg>
              <p className="text-gray-400 text-xs">No comments match your filter</p>
            </div>
          )}
        </div>
      </div>

      <Pagination page={page} totalPages={totalPages} totalItems={filtered.length} perPage={perPage} label="comments" onPageChange={setPage} />

      {/* Confirmation Popup */}
      {confirmAction && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-sm shadow-xl">
            <div className="p-6 text-center">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-4 ${
                  confirmAction.type === "approve" ? "bg-green-100" : "bg-red-100"
                }`}
              >
                {confirmAction.type === "approve" ? (
                  <svg className="w-6 h-6 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                {confirmAction.type === "approve" ? "Approve Comment?" : "Delete Comment?"}
              </h3>
              <p className="text-xs text-gray-500">
                {confirmAction.type === "approve"
                  ? `Are you sure you want to approve the comment by "${confirmAction.name}"? It will be visible to all readers.`
                  : `Are you sure you want to delete the comment by "${confirmAction.name}"? This action cannot be undone.`}
              </p>
            </div>
            <div className="px-6 pb-5 flex items-center justify-center gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="px-4 py-2 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => confirmAction.type === "approve" ? approve(confirmAction.id) : remove(confirmAction.id)}
                className={`px-4 py-2 text-xs font-medium text-white rounded-lg transition-colors ${
                  confirmAction.type === "approve" ? "bg-green-600 hover:bg-green-700" : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {confirmAction.type === "approve" ? "Yes, Approve" : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Reply Popup */}
      {replyTo && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-xl w-full max-w-md shadow-xl">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="text-sm font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                Reply to {replyTo.name}
              </h3>
              <button
                onClick={() => { setReplyTo(null); setReplyText(""); }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-5 space-y-3">
              <div className="bg-gray-50 rounded-lg p-3">
                <p className="text-[10px] text-gray-400 uppercase tracking-wider mb-1">Original comment</p>
                <p className="text-xs text-gray-600 leading-relaxed">{replyTo.content}</p>
              </div>
              <textarea
                rows={4}
                placeholder="Write your reply..."
                value={replyText}
                onChange={(e) => setReplyText(e.target.value)}
                className="w-full px-3 py-2 border border-gray-200 rounded-lg text-xs focus:outline-none focus:ring-1 focus:ring-gray-300 resize-none leading-relaxed"
                autoFocus
              />
            </div>
            <div className="px-5 pb-4 flex items-center justify-end gap-2">
              <button
                onClick={() => { setReplyTo(null); setReplyText(""); }}
                className="px-3 py-1.5 text-xs font-medium text-gray-600 border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => { setReplyTo(null); setReplyText(""); }}
                disabled={!replyText.trim()}
                className="px-3 py-1.5 text-xs font-medium text-white bg-[#C41E3A] rounded-lg hover:bg-[#9B1530] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Send Reply
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
