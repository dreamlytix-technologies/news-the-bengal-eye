"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { newsArticles, mockComments, categories } from "@/lib/data";

export default function AdminDashboard() {
  const recentArticles = newsArticles.slice(0, 6);
  const [comments, setComments] = useState([...mockComments]);
  const pendingComments = comments.filter((c) => !c.isApproved);
  const [confirmAction, setConfirmAction] = useState<{ type: "approve" | "delete"; id: string; name: string } | null>(null);

  const approveComment = (id: string) => {
    setComments((prev) => prev.map((c) => (c.id === id ? { ...c, isApproved: true } : c)));
    setConfirmAction(null);
  };

  const deleteComment = (id: string) => {
    setComments((prev) => prev.filter((c) => c.id !== id));
    setConfirmAction(null);
  };

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const totalArticles = newsArticles.length;
  const totalComments = comments.length;

  return (
    <div className="flex-1 overflow-auto">
      {/* Header */}
      <div className="px-5 pt-5 pb-4 flex items-end justify-between">
        <div>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-0.5">{today}</p>
          <h1 className="text-lg font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
            Welcome back
          </h1>
        </div>
        <Link
          href="/admin/news/create"
          className="flex items-center gap-1.5 px-3.5 py-2 bg-[#C41E3A] text-white text-[11px] font-semibold rounded-lg hover:bg-[#9B1530] transition-all hover:shadow-lg hover:shadow-red-200/40"
        >
          <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
          </svg>
          New Article
        </Link>
      </div>

      <div className="px-5 pb-5 space-y-4">
        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: "Total Articles", value: totalArticles, change: "+12 this week", trend: "up", gradient: "from-red-500 to-rose-600", iconBg: "bg-red-50 text-red-500" },
            { label: "Pending Comments", value: pendingComments.length, change: `${pendingComments.length} awaiting`, trend: "neutral", gradient: "from-amber-500 to-orange-500", iconBg: "bg-amber-50 text-amber-500" },
            { label: "Total Comments", value: totalComments, change: "All time", trend: "up", gradient: "from-blue-500 to-indigo-600", iconBg: "bg-blue-50 text-blue-500" },
            { label: "Categories", value: categories.length, change: "Active", trend: "up", gradient: "from-emerald-500 to-green-600", iconBg: "bg-emerald-50 text-emerald-500" },
          ].map((stat) => (
            <div key={stat.label} className="group relative overflow-hidden bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md transition-all">
              <div className={`absolute top-0 right-0 w-20 h-20 bg-gradient-to-br ${stat.gradient} opacity-[0.06] rounded-bl-[60px] group-hover:opacity-[0.1] transition-opacity`} />
              <div className="flex items-start justify-between relative">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">{stat.label}</p>
                  <p className="text-xl font-black text-gray-900 mt-1" style={{ fontFamily: "var(--font-playfair)" }}>
                    {stat.value}
                  </p>
                </div>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${stat.iconBg}`}>
                  {stat.label === "Total Articles" && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" /></svg>
                  )}
                  {stat.label === "Pending Comments" && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" /></svg>
                  )}
                  {stat.label === "Total Comments" && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 8h10M7 12h4m1 8l-4-4H5a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v8a2 2 0 01-2 2h-3l-4 4z" /></svg>
                  )}
                  {stat.label === "Categories" && (
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z" /></svg>
                  )}
                </div>
              </div>
              <p className={`text-[10px] font-medium mt-2 ${stat.trend === "up" ? "text-emerald-600" : stat.trend === "neutral" ? "text-amber-600" : "text-gray-400"}`}>
                {stat.trend === "up" && <span className="inline-block mr-0.5">↑</span>}
                {stat.change}
              </p>
            </div>
          ))}
        </div>

        {/* Main content grid */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          {/* Recent Articles — wider */}
          <div className="lg:col-span-3 bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-4 bg-[#C41E3A] rounded-full" />
                <h3 className="text-xs font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                  Recent Articles
                </h3>
              </div>
              <Link href="/admin/news" className="text-[10px] text-[#C41E3A] hover:underline font-semibold uppercase tracking-wider">
                View all →
              </Link>
            </div>
            <div>
              {recentArticles.map((a, i) => (
                <div
                  key={a.id}
                  className={`flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50/80 transition-colors ${
                    i < recentArticles.length - 1 ? "border-b border-gray-50" : ""
                  }`}
                >
                  <span className="text-[10px] font-bold text-gray-300 w-4 text-center flex-shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={a.image} alt={a.title} fill className="object-cover" sizes="40px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-[11px] font-semibold text-gray-800 line-clamp-1 leading-snug">
                      {a.title}
                    </p>
                    <div className="flex items-center gap-2 mt-0.5">
                      <span
                        className="text-[9px] font-bold px-1.5 py-0.5 rounded-full"
                        style={{ color: a.category.color, background: a.category.bgColor }}
                      >
                        {a.category.name}
                      </span>
                      <span className="text-[9px] text-gray-400">{a.author}</span>
                      <span className="text-[9px] text-gray-300 hidden sm:inline">·</span>
                      <span className="text-[9px] text-gray-400 hidden sm:inline">{a.date}</span>
                    </div>
                  </div>
                  <div className="flex gap-0.5 flex-shrink-0">
                    <Link
                      href={`/admin/news/edit/${a.id}`}
                      className="p-1.5 text-gray-300 hover:text-blue-500 hover:bg-blue-50 rounded-lg transition-colors"
                      title="Edit"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </Link>
                    <Link
                      href={`/news/${a.slug}`}
                      className="p-1.5 text-gray-300 hover:text-emerald-500 hover:bg-emerald-50 rounded-lg transition-colors"
                      title="View"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Pending Comments — narrower */}
          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
              <div className="flex items-center gap-2">
                <div className="w-1.5 h-4 bg-amber-500 rounded-full" />
                <h3 className="text-xs font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                  Pending
                </h3>
                {pendingComments.length > 0 && (
                  <span className="w-5 h-5 bg-amber-500 text-white text-[9px] font-bold rounded-full flex items-center justify-center">
                    {pendingComments.length}
                  </span>
                )}
              </div>
              <Link href="/admin/comments" className="text-[10px] text-[#C41E3A] hover:underline font-semibold uppercase tracking-wider">
                Manage →
              </Link>
            </div>
            {pendingComments.length === 0 ? (
              <div className="py-12 text-center">
                <div className="w-10 h-10 bg-green-50 rounded-full flex items-center justify-center mx-auto mb-2">
                  <svg className="w-5 h-5 text-green-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-[11px] text-gray-400">All caught up!</p>
              </div>
            ) : (
              <div>
                {pendingComments.map((c, i) => (
                  <div
                    key={c.id}
                    className={`px-4 py-3 hover:bg-amber-50/30 transition-colors ${
                      i < pendingComments.length - 1 ? "border-b border-gray-50" : ""
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      <Image
                        src={c.avatar}
                        alt={c.name}
                        width={28}
                        height={28}
                        className="rounded-full object-cover flex-shrink-0 ring-2 ring-amber-100"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1.5 mb-0.5">
                          <span className="text-[11px] font-semibold text-gray-900">{c.name}</span>
                          <span className="text-[9px] text-gray-400">{c.date}</span>
                        </div>
                        <p className="text-[11px] text-gray-600 leading-relaxed line-clamp-2">{c.content}</p>
                        <p className="text-[9px] text-gray-400 mt-1 truncate">
                          on <span className="text-[#C41E3A]">{c.newsTitle}</span>
                        </p>
                        <div className="flex gap-1.5 mt-2">
                          <button
                            onClick={() => setConfirmAction({ type: "approve", id: c.id, name: c.name })}
                            className="px-2 py-0.5 bg-emerald-500 text-white text-[9px] font-semibold rounded-md hover:bg-emerald-600 transition-colors"
                          >
                            Approve
                          </button>
                          <button
                            onClick={() => setConfirmAction({ type: "delete", id: c.id, name: c.name })}
                            className="px-2 py-0.5 bg-white text-red-500 text-[9px] font-semibold rounded-md border border-red-200 hover:bg-red-50 transition-colors"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Quick links */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: "Write Article", href: "/admin/news/create", icon: "M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z", color: "text-blue-500", bg: "bg-blue-50" },
            { label: "Categories", href: "/admin/categories", icon: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z", color: "text-purple-500", bg: "bg-purple-50" },
            { label: "Subscribers", href: "/admin/subscribers", icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", color: "text-emerald-500", bg: "bg-emerald-50" },
            { label: "Users", href: "/admin/users", icon: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z", color: "text-orange-500", bg: "bg-orange-50" },
          ].map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="group flex items-center gap-2.5 bg-white rounded-xl border border-gray-100 px-3.5 py-3 hover:shadow-md hover:border-gray-200 transition-all"
            >
              <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${item.bg} group-hover:scale-110 transition-transform`}>
                <svg className={`w-4 h-4 ${item.color}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                </svg>
              </div>
              <span className="text-[11px] font-semibold text-gray-700 group-hover:text-gray-900">{item.label}</span>
              <svg className="w-3 h-3 text-gray-300 ml-auto group-hover:text-gray-500 group-hover:translate-x-0.5 transition-all" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </Link>
          ))}
        </div>
      </div>

      {/* Confirmation Popup */}
      {confirmAction && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl w-full max-w-sm shadow-2xl">
            <div className="p-6 text-center">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center mx-auto mb-4 ${
                  confirmAction.type === "approve" ? "bg-emerald-50" : "bg-red-50"
                }`}
              >
                {confirmAction.type === "approve" ? (
                  <svg className="w-7 h-7 text-emerald-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                ) : (
                  <svg className="w-7 h-7 text-red-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                  </svg>
                )}
              </div>
              <h3 className="text-base font-bold text-gray-900 mb-1" style={{ fontFamily: "var(--font-playfair)" }}>
                {confirmAction.type === "approve" ? "Approve Comment?" : "Delete Comment?"}
              </h3>
              <p className="text-xs text-gray-500 leading-relaxed">
                {confirmAction.type === "approve"
                  ? `Approve the comment by "${confirmAction.name}"? It will be visible to readers.`
                  : `Delete the comment by "${confirmAction.name}"? This cannot be undone.`}
              </p>
            </div>
            <div className="px-6 pb-5 flex items-center justify-center gap-3">
              <button
                onClick={() => setConfirmAction(null)}
                className="px-5 py-2 text-xs font-medium text-gray-600 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() =>
                  confirmAction.type === "approve"
                    ? approveComment(confirmAction.id)
                    : deleteComment(confirmAction.id)
                }
                className={`px-5 py-2 text-xs font-semibold text-white rounded-xl transition-all hover:shadow-lg ${
                  confirmAction.type === "approve"
                    ? "bg-emerald-500 hover:bg-emerald-600 hover:shadow-emerald-200/50"
                    : "bg-red-500 hover:bg-red-600 hover:shadow-red-200/50"
                }`}
              >
                {confirmAction.type === "approve" ? "Yes, Approve" : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
