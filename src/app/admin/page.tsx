"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { canOptimize } from "@/lib/images";
import { useAdmin, useLoad } from "@/components/admin/AdminContext";
import { ConfirmDialog, ErrorState, LoadingState, StatusBadge } from "@/components/admin/ui";
import { api } from "@/lib/client-api";
import { enDate } from "@/lib/format";
import type { Comment, DashboardStats, NewsArticle } from "@/types";

interface DashboardData {
  stats: DashboardStats;
  recentArticles: NewsArticle[];
  pendingComments: Comment[];
}

export default function AdminDashboard() {
  const { user, can, toast, refreshCounts } = useAdmin();
  const { data, error, loading, reload, setData } = useLoad(() => api<DashboardData>("/api/admin/stats"), []);
  const [confirm, setConfirm] = useState<{ type: "approve" | "delete"; comment: Comment } | null>(null);
  const [busy, setBusy] = useState(false);

  const today = new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "short", year: "numeric" });

  const moderate = async () => {
    if (!confirm || !data) return;
    setBusy(true);
    try {
      if (confirm.type === "approve") {
        await api(`/api/admin/comments/${confirm.comment.id}`, { method: "PATCH", json: { status: "approved" } });
      } else {
        await api(`/api/admin/comments/${confirm.comment.id}`, { method: "DELETE" });
      }
      setData({
        ...data,
        pendingComments: data.pendingComments.filter((c) => c.id !== confirm.comment.id),
        stats: { ...data.stats, pendingComments: Math.max(0, data.stats.pendingComments - 1) },
      });
      toast(confirm.type === "approve" ? "Comment approved" : "Comment deleted");
      refreshCounts();
      setConfirm(null);
    } catch (e) {
      toast((e as Error).message, "error");
    } finally {
      setBusy(false);
    }
  };

  if (loading && !data) return <LoadingState />;
  if (error || !data) return <ErrorState message={error ?? "Failed to load"} onRetry={reload} />;
  const { stats } = data;

  const cards = [
    { label: "Articles", value: stats.totalArticles, note: `${stats.publishedArticles} live · ${stats.draftArticles} drafts`, icon: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z", tint: "bg-red-50 text-red-500" },
    { label: "Total Views", value: stats.totalViews.toLocaleString("en-IN"), note: `${stats.todayViews.toLocaleString("en-IN")} today`, icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z", tint: "bg-blue-50 text-blue-500" },
    { label: "Pending Comments", value: stats.pendingComments, note: `${stats.totalComments} total comments`, icon: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z", tint: "bg-amber-50 text-amber-500" },
    { label: "Subscribers", value: stats.activeSubscribers, note: `${stats.totalCategories} categories · ${stats.totalUsers} staff`, icon: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z", tint: "bg-emerald-50 text-emerald-500" },
  ];

  const quick = [
    { label: "Write Article", href: "/admin/news/create", perm: "articles" as const },
    { label: "Categories", href: "/admin/categories", perm: "categories" as const },
    { label: "Media Library", href: "/admin/media", perm: "media" as const },
    { label: "Analytics", href: "/admin/analytics", perm: "analytics" as const },
  ].filter((q) => can(q.perm));

  return (
    <div className="flex-1 overflow-auto">
      <div className="pl-14 pr-5 md:px-5 pt-5 pb-4 flex items-end justify-between">
        <div>
          <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-0.5">{today}</p>
          <h1 className="text-lg font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
            নমস্কার, {user.name.split(" ")[0]}
          </h1>
        </div>
        {can("articles") && (
          <Link
            href="/admin/news/create"
            className="flex items-center gap-1.5 px-3.5 py-2 bg-[#C41E3A] text-white text-[11px] font-semibold rounded-lg hover:bg-[#9B1530] transition-all"
          >
            + New Article
          </Link>
        )}
      </div>

      <div className="px-5 pb-5 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {cards.map((c) => (
            <div key={c.label} className="bg-white rounded-xl border border-gray-100 p-4 hover:shadow-md transition-all">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] text-gray-400 uppercase tracking-wider font-medium">{c.label}</p>
                  <p className="text-xl font-black text-gray-900 mt-1">{c.value}</p>
                </div>
                <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${c.tint}`}>
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={c.icon} />
                  </svg>
                </div>
              </div>
              <p className="text-[10px] font-medium mt-2 text-gray-500">{c.note}</p>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-4">
          <div className="lg:col-span-3 bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
              <h3 className="text-xs font-bold text-gray-900">Recently Updated Articles</h3>
              <Link href="/admin/news" className="text-[10px] text-[#C41E3A] hover:underline font-semibold uppercase tracking-wider">
                View all →
              </Link>
            </div>
            {data.recentArticles.length === 0 && <p className="py-10 text-center text-[11px] text-gray-400">No articles yet.</p>}
            {data.recentArticles.map((a) => (
              <div key={a.id} className="flex items-center gap-3 px-4 py-2.5 hover:bg-gray-50/80 border-b border-gray-50 last:border-0">
                <div className="relative w-10 h-10 rounded-lg overflow-hidden flex-shrink-0">
                  <Image src={a.image} unoptimized={!canOptimize(a.image)} alt="" fill className="object-cover" sizes="40px" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-[12px] font-semibold text-gray-800 line-clamp-1">{a.title}</p>
                  <div className="flex items-center gap-2 mt-0.5 flex-wrap">
                    <span className="text-[9px] font-bold px-1.5 py-0.5 rounded-full" style={{ color: a.category.color, background: a.category.bgColor }}>
                      {a.category.name}
                    </span>
                    <StatusBadge status={a.status} />
                    <span className="text-[9px] text-gray-400">{enDate(a.updatedAt)}</span>
                    <span className="text-[9px] text-gray-400">{a.views.toLocaleString("en-IN")} views</span>
                  </div>
                </div>
                <Link href={`/admin/news/edit/${a.id}`} className="text-[10px] text-blue-600 hover:underline">
                  Edit
                </Link>
              </div>
            ))}
          </div>

          <div className="lg:col-span-2 bg-white rounded-xl border border-gray-100 overflow-hidden">
            <div className="px-4 py-3 flex items-center justify-between border-b border-gray-100">
              <h3 className="text-xs font-bold text-gray-900">Pending Comments ({stats.pendingComments})</h3>
              {can("comments") && (
                <Link href="/admin/comments?status=pending" className="text-[10px] text-[#C41E3A] hover:underline font-semibold uppercase tracking-wider">
                  Manage →
                </Link>
              )}
            </div>
            {data.pendingComments.length === 0 ? (
              <p className="py-12 text-center text-[11px] text-gray-400">All caught up!</p>
            ) : (
              data.pendingComments.map((c) => (
                <div key={c.id} className="px-4 py-3 border-b border-gray-50 last:border-0">
                  <div className="flex items-center gap-1.5 mb-0.5">
                    <span className="text-[11px] font-semibold text-gray-900">{c.name}</span>
                    <span className="text-[9px] text-gray-400">{enDate(c.date)}</span>
                  </div>
                  <p className="text-[11px] text-gray-600 leading-relaxed line-clamp-2">{c.content}</p>
                  <p className="text-[9px] text-gray-400 mt-1 truncate">
                    on <span className="text-[#C41E3A]">{c.articleTitle}</span>
                  </p>
                  <div className="flex gap-1.5 mt-2">
                    <button onClick={() => setConfirm({ type: "approve", comment: c })} className="px-2 py-0.5 bg-emerald-500 text-white text-[9px] font-semibold rounded-md hover:bg-emerald-600">
                      Approve
                    </button>
                    <button onClick={() => setConfirm({ type: "delete", comment: c })} className="px-2 py-0.5 bg-white text-red-500 text-[9px] font-semibold rounded-md border border-red-200 hover:bg-red-50">
                      Delete
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {quick.map((q) => (
            <Link
              key={q.href}
              href={q.href}
              className="flex items-center justify-between bg-white rounded-xl border border-gray-100 px-3.5 py-3 hover:shadow-md transition-all text-[11px] font-semibold text-gray-700"
            >
              {q.label}
              <span className="text-gray-300">→</span>
            </Link>
          ))}
        </div>
      </div>

      {confirm && (
        <ConfirmDialog
          title={confirm.type === "approve" ? "Approve comment?" : "Delete comment?"}
          message={
            confirm.type === "approve"
              ? `The comment by "${confirm.comment.name}" will become visible to readers.`
              : `The comment by "${confirm.comment.name}" will be permanently deleted.`
          }
          confirmLabel={confirm.type === "approve" ? "Approve" : "Delete"}
          danger={confirm.type === "delete"}
          loading={busy}
          onConfirm={moderate}
          onCancel={() => setConfirm(null)}
        />
      )}
    </div>
  );
}
