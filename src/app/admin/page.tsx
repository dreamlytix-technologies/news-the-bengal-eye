"use client";

import Link from "next/link";
import Image from "next/image";
import { newsArticles, mockComments, categories } from "@/lib/data";

const stats = [
  {
    label: "Total Articles",
    value: "613",
    change: "+12 this week",
    up: true,
    color: "#C41E3A",
    bg: "#FEF2F2",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
      </svg>
    ),
  },
  {
    label: "Today's Views",
    value: "284,720",
    change: "+18.4% vs yesterday",
    up: true,
    color: "#2563EB",
    bg: "#EFF6FF",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
      </svg>
    ),
  },
  {
    label: "Pending Comments",
    value: "24",
    change: "2 new today",
    up: false,
    color: "#D97706",
    bg: "#FFFBEB",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
      </svg>
    ),
  },
  {
    label: "Registered Users",
    value: "12,480",
    change: "+340 this month",
    up: true,
    color: "#059669",
    bg: "#ECFDF5",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
      </svg>
    ),
  },
];

const weeklyData = [
  { day: "Mon", views: 42000 },
  { day: "Tue", views: 58000 },
  { day: "Wed", views: 51000 },
  { day: "Thu", views: 78000 },
  { day: "Fri", views: 95000 },
  { day: "Sat", views: 112000 },
  { day: "Sun", views: 87000 },
];

const maxViews = Math.max(...weeklyData.map((d) => d.views));

export default function AdminDashboard() {
  const recentArticles = newsArticles.slice(0, 6);
  const pendingComments = mockComments.filter((c) => !c.isApproved);
  const today = new Date().toLocaleDateString("en-BD", {
    weekday: "long",
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div className="flex-1">
      {/* Header */}
      <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
        <div>
          <h1 className="text-xl font-bold text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
            Dashboard
          </h1>
          <p className="text-xs text-gray-500 mt-0.5">{today}</p>
        </div>
        <div className="flex items-center gap-3">
          <Link
            href="/admin/news/create"
            className="flex items-center gap-2 px-4 py-2 bg-[#C41E3A] text-white text-sm font-medium rounded-lg hover:bg-[#9B1530] transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
            New Article
          </Link>
        </div>
      </div>

      <div className="p-6 space-y-6">
        {/* Stats grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <div key={stat.label} className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
              <div className="flex items-start justify-between mb-3">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center"
                  style={{ background: stat.bg, color: stat.color }}
                >
                  {stat.icon}
                </div>
                <span
                  className={`text-xs font-medium flex items-center gap-1 ${
                    stat.up ? "text-green-600" : "text-amber-600"
                  }`}
                >
                  {stat.up ? "▲" : "●"} {stat.change}
                </span>
              </div>
              <p className="text-2xl font-black text-gray-900" style={{ fontFamily: "var(--font-playfair)" }}>
                {stat.value}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Chart + Quick actions */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
          {/* Weekly views chart */}
          <div className="lg:col-span-2 bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h3 className="font-bold text-gray-900 text-base" style={{ fontFamily: "var(--font-playfair)" }}>
                  Weekly Page Views
                </h3>
                <p className="text-xs text-gray-500 mt-0.5">Total: 523,000 views this week</p>
              </div>
              <select className="text-xs border border-gray-200 rounded px-2 py-1.5 text-gray-600 focus:outline-none">
                <option>This Week</option>
                <option>Last Week</option>
                <option>Last Month</option>
              </select>
            </div>
            <div className="flex items-end gap-3 h-36">
              {weeklyData.map((d) => (
                <div key={d.day} className="flex-1 flex flex-col items-center gap-1.5">
                  <div
                    className="w-full rounded-t-lg bg-[#C41E3A] transition-all hover:bg-[#9B1530]"
                    style={{ height: `${(d.views / maxViews) * 100}%`, minHeight: "8px" }}
                    title={`${d.views.toLocaleString()} views`}
                  />
                  <span className="text-[10px] text-gray-500 font-medium">{d.day}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Category breakdown */}
          <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-100">
            <h3 className="font-bold text-gray-900 text-base mb-5" style={{ fontFamily: "var(--font-playfair)" }}>
              By Category
            </h3>
            <div className="space-y-3.5">
              {categories.map((cat) => {
                const pct = Math.round((cat.articleCount / 613) * 100);
                return (
                  <div key={cat.slug}>
                    <div className="flex items-center justify-between text-xs mb-1">
                      <span className="font-medium text-gray-700">{cat.name}</span>
                      <span className="text-gray-500">{cat.articleCount} ({pct}%)</span>
                    </div>
                    <div className="w-full bg-gray-100 rounded-full h-1.5">
                      <div
                        className="h-1.5 rounded-full transition-all"
                        style={{ width: `${pct}%`, background: cat.color }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Recent articles + Pending comments */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          {/* Recent articles */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                Recent Articles
              </h3>
              <Link href="/admin/news" className="text-xs text-[#C41E3A] hover:underline font-medium">
                View all →
              </Link>
            </div>
            <div className="divide-y divide-gray-50">
              {recentArticles.map((a) => (
                <div key={a.id} className="flex items-start gap-3 px-5 py-3.5 hover:bg-gray-50 transition-colors">
                  <div className="relative w-12 h-12 rounded-lg overflow-hidden flex-shrink-0">
                    <Image src={a.image} alt={a.title} fill className="object-cover" sizes="48px" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p
                      className="text-xs font-semibold text-gray-800 line-clamp-2 leading-snug"
                      style={{ fontFamily: "var(--font-playfair)" }}
                    >
                      {a.title}
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className="text-[10px] font-bold px-1.5 py-0.5 rounded-full"
                        style={{ color: a.category.color, background: a.category.bgColor }}
                      >
                        {a.category.name}
                      </span>
                      <span className="text-[10px] text-gray-400">{a.date}</span>
                      <span className="text-[10px] text-gray-400 ml-auto">
                        {a.views.toLocaleString()}v
                      </span>
                    </div>
                  </div>
                  <div className="flex gap-1 flex-shrink-0">
                    <Link
                      href={`/admin/news/edit/${a.id}`}
                      className="p-1.5 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded transition-colors"
                      title="Edit"
                    >
                      <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                      </svg>
                    </Link>
                    <Link
                      href={`/news/${a.slug}`}
                      className="p-1.5 text-gray-400 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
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

          {/* Pending comments */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="px-5 py-4 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-gray-900 text-sm" style={{ fontFamily: "var(--font-playfair)" }}>
                  Pending Comments
                </h3>
                <span className="bg-amber-100 text-amber-700 text-[10px] font-bold px-1.5 py-0.5 rounded-full">
                  {pendingComments.length}
                </span>
              </div>
              <Link href="/admin/comments" className="text-xs text-[#C41E3A] hover:underline font-medium">
                Manage →
              </Link>
            </div>
            {pendingComments.length === 0 ? (
              <div className="py-10 text-center">
                <p className="text-sm text-gray-400">All comments are approved</p>
              </div>
            ) : (
              <div className="divide-y divide-gray-50">
                {pendingComments.map((c) => (
                  <div key={c.id} className="px-5 py-4">
                    <div className="flex items-start gap-3">
                      <Image
                        src={c.avatar}
                        alt={c.name}
                        width={32}
                        height={32}
                        className="rounded-full object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="text-xs font-semibold text-gray-900">{c.name}</span>
                          <span className="text-[10px] text-gray-400">{c.date}</span>
                        </div>
                        <p className="text-xs text-gray-600 line-clamp-2">{c.content}</p>
                        <p className="text-[10px] text-gray-400 mt-1">On: {c.newsTitle.substring(0, 50)}...</p>
                        <div className="flex gap-2 mt-2">
                          <button className="px-3 py-1 bg-green-100 text-green-700 text-[11px] font-medium rounded hover:bg-green-200 transition-colors">
                            Approve
                          </button>
                          <button className="px-3 py-1 bg-red-100 text-red-700 text-[11px] font-medium rounded hover:bg-red-200 transition-colors">
                            Delete
                          </button>
                          <button className="px-3 py-1 bg-gray-100 text-gray-600 text-[11px] font-medium rounded hover:bg-gray-200 transition-colors">
                            Spam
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

        {/* Quick actions */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-gray-100">
          <h3 className="font-bold text-gray-900 text-sm mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
            Quick Actions
          </h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {[
              { label: "New Article", href: "/admin/news/create", color: "#C41E3A", bg: "#FEF2F2" },
              { label: "Add Category", href: "/admin/categories", color: "#7C3AED", bg: "#F5F3FF" },
              { label: "View Comments", href: "/admin/comments", color: "#D97706", bg: "#FFFBEB" },
              { label: "View Site", href: "/", color: "#059669", bg: "#ECFDF5" },
            ].map((a) => (
              <Link
                key={a.label}
                href={a.href}
                className="flex items-center justify-center py-4 rounded-xl text-sm font-semibold transition-opacity hover:opacity-80"
                style={{ background: a.bg, color: a.color }}
              >
                {a.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
