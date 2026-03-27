"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { mockComments } from "@/lib/data";

export default function AdminCommentsPage() {
  const [comments, setComments] = useState([...mockComments]);
  const [filter, setFilter] = useState<"all" | "pending" | "approved">("all");
  const [search, setSearch] = useState("");

  const filtered = comments.filter((c) => {
    const matchFilter =
      filter === "all" ||
      (filter === "pending" && !c.isApproved) ||
      (filter === "approved" && c.isApproved);
    const matchSearch =
      !search ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.content.toLowerCase().includes(search.toLowerCase());
    return matchFilter && matchSearch;
  });

  const pending = comments.filter((c) => !c.isApproved).length;
  const approved = comments.filter((c) => c.isApproved).length;

  const approve = (id: string) =>
    setComments((prev) => prev.map((c) => (c.id === id ? { ...c, isApproved: true } : c)));

  const remove = (id: string) => setComments((prev) => prev.filter((c) => c.id !== id));

  const approveAll = () =>
    setComments((prev) =>
      prev.map((c) => (!c.isApproved ? { ...c, isApproved: true } : c))
    );

  return (
    <div className="flex-1">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 sticky top-0 z-10 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
            Comments
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">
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
            className="px-4 py-2 bg-green-600 text-white text-sm font-medium rounded-lg hover:bg-green-700 transition-colors"
          >
            Approve All ({pending})
          </button>
        )}
      </div>

      <div className="p-6">
        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-6">
          {[
            { label: "Total Comments", value: comments.length, color: "#6B7280", bg: "#F9FAFB" },
            { label: "Approved", value: approved, color: "#059669", bg: "#ECFDF5" },
            { label: "Pending", value: pending, color: "#D97706", bg: "#FFFBEB" },
          ].map((s) => (
            <div
              key={s.label}
              className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 text-center"
            >
              <p className="text-2xl font-black" style={{ color: s.color, fontFamily: "var(--font-playfair)" }}>
                {s.value}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 mb-5 flex flex-wrap items-center gap-3">
          <div className="flex gap-1">
            {(["all", "pending", "approved"] as const).map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`px-4 py-2 rounded-lg text-sm font-medium capitalize transition-colors ${
                  filter === f
                    ? "bg-[#C41E3A] text-white"
                    : "text-gray-600 hover:bg-gray-100"
                }`}
              >
                {f}
                {f === "pending" && pending > 0 && (
                  <span className="ml-1.5 bg-amber-200 text-amber-800 text-[10px] px-1.5 py-0.5 rounded-full font-bold">
                    {pending}
                  </span>
                )}
              </button>
            ))}
          </div>
          <div className="relative ml-auto">
            <svg className="w-4 h-4 text-gray-400 absolute left-3 top-1/2 -translate-y-1/2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
            <input
              type="text"
              placeholder="Search comments..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-[#C41E3A] w-48"
            />
          </div>
        </div>

        {/* Comments list */}
        {filtered.length === 0 ? (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-100">
            <svg className="w-12 h-12 text-gray-200 mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
            </svg>
            <p className="text-gray-400 text-sm">No comments match your filter</p>
          </div>
        ) : (
          <div className="space-y-3">
            {filtered.map((c) => (
              <div
                key={c.id}
                className={`bg-white rounded-xl shadow-sm border transition-all ${
                  !c.isApproved
                    ? "border-amber-200 bg-amber-50/30"
                    : "border-gray-100"
                }`}
              >
                <div className="p-5">
                  <div className="flex items-start gap-4">
                    <Image
                      src={c.avatar}
                      alt={c.name}
                      width={44}
                      height={44}
                      className="rounded-full object-cover flex-shrink-0 ring-2 ring-gray-100"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 flex-wrap mb-1">
                        <span className="font-semibold text-sm text-gray-900">{c.name}</span>
                        <span className="text-xs text-gray-400">{c.email}</span>
                        <span className="text-xs text-gray-400">·</span>
                        <span className="text-xs text-gray-400">{c.date}</span>
                        <span
                          className={`ml-auto text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            c.isApproved
                              ? "bg-green-100 text-green-700"
                              : "bg-amber-100 text-amber-700"
                          }`}
                        >
                          {c.isApproved ? "Approved" : "Pending"}
                        </span>
                      </div>
                      <p className="text-sm text-gray-600 leading-relaxed">{c.content}</p>
                      <div className="mt-2 flex items-center gap-1 text-[11px] text-gray-400">
                        <span>On:</span>
                        <Link
                          href={`/news/${c.newsId}`}
                          className="text-[#C41E3A] hover:underline truncate max-w-xs"
                        >
                          {c.newsTitle}
                        </Link>
                      </div>
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="mt-4 pt-3 border-t border-gray-100 flex items-center gap-2">
                    {!c.isApproved && (
                      <button
                        onClick={() => approve(c.id)}
                        className="flex items-center gap-1.5 px-3 py-1.5 bg-green-100 text-green-700 text-xs font-medium rounded-lg hover:bg-green-200 transition-colors"
                      >
                        <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                        </svg>
                        Approve
                      </button>
                    )}
                    <button className="flex items-center gap-1.5 px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg hover:bg-gray-200 transition-colors">
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h10a8 8 0 018 8v2M3 10l6 6m-6-6l6-6" />
                      </svg>
                      Reply
                    </button>
                    <button
                      onClick={() => remove(c.id)}
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-red-100 text-red-700 text-xs font-medium rounded-lg hover:bg-red-200 transition-colors ml-auto"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                      </svg>
                      Delete
                    </button>
                    <button className="px-3 py-1.5 bg-gray-100 text-gray-600 text-xs font-medium rounded-lg hover:bg-gray-200 transition-colors">
                      Mark as Spam
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
