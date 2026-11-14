"use client";

import { useState } from "react";
import Link from "next/link";
import { useLoad } from "@/components/admin/AdminContext";
import { Card, ErrorState, LoadingState, PageHeader } from "@/components/admin/ui";
import { api } from "@/lib/client-api";

type Analytics = {
  periodViews: number;
  previousPeriodViews: number;
  totalViews: number;
  approvedComments: number;
  daily: { day: string; views: number }[];
  sources: Record<"direct" | "search" | "social" | "referral" | "email", number>;
  topArticles: { id: string; title: string; slug: string; views: number; category: string; readTime: number }[];
  categories: { name: string; color: string; views: number; articles: number }[];
};

const SOURCE_LABEL = { direct: "Direct", search: "Search", social: "Social", referral: "Referral", email: "Email" };
const SOURCE_COLOR = { direct: "#1F2937", search: "#2563EB", social: "#C41E3A", referral: "#16A34A", email: "#CA8A04" };
const n = (v: number) => v.toLocaleString("en-IN");

export default function AnalyticsPage() {
  const [days, setDays] = useState<7 | 30>(7);
  const { data, error, loading, reload } = useLoad(() => api<Analytics>(`/api/admin/analytics?days=${days}`), [days]);

  if (error) return <ErrorState message={error} onRetry={reload} />;
  if (!data) return <LoadingState />;

  const change = data.previousPeriodViews ? ((data.periodViews - data.previousPeriodViews) / data.previousPeriodViews) * 100 : 0;
  const max = Math.max(1, ...data.daily.map((d) => d.views));
  const srcTotal = Object.values(data.sources).reduce((a, b) => a + b, 0) || 1;
  const catMax = Math.max(1, ...data.categories.map((c) => c.views));

  return (
    <div className="flex-1 flex flex-col h-full">
      <PageHeader
        title="Analytics"
        subtitle={loading ? "Refreshing…" : `Last ${days} days`}
        actions={
          <div className="flex border border-gray-200 rounded-lg overflow-hidden text-[11px]">
            {([7, 30] as const).map((d) => (
              <button key={d} onClick={() => setDays(d)} className={`px-3 py-1.5 ${days === d ? "bg-gray-900 text-white" : "bg-white text-gray-600"}`}>
                {d} days
              </button>
            ))}
          </div>
        }
      />
      <div className="flex-1 overflow-auto p-4 space-y-4">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {[
            { label: `Views (${days}d)`, value: n(data.periodViews), sub: `${change >= 0 ? "▲" : "▼"} ${Math.abs(change).toFixed(1)}% vs previous ${days}d`, good: change >= 0 },
            { label: "Avg. daily views", value: n(Math.round(data.periodViews / days)) },
            { label: "All-time article views", value: n(data.totalViews) },
            { label: "Approved comments", value: n(data.approvedComments) },
          ].map((s) => (
            <Card key={s.label} className="p-4">
              <p className="text-[10px] text-gray-500 uppercase font-semibold tracking-wider">{s.label}</p>
              <p className="text-2xl font-bold text-gray-900 mt-1 tabular-nums">{s.value}</p>
              {s.sub && <p className={`text-[10px] mt-0.5 ${s.good ? "text-emerald-600" : "text-red-600"}`}>{s.sub}</p>}
            </Card>
          ))}
        </div>

        <Card className="p-4">
          <h3 className="text-xs font-bold text-gray-900 mb-4">Daily page views</h3>
          <div className="flex items-end gap-1 h-48" role="img" aria-label="Daily views bar chart">
            {data.daily.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center justify-end h-full group min-w-0">
                <span className="text-[9px] text-gray-500 opacity-0 group-hover:opacity-100 tabular-nums">{n(d.views)}</span>
                <div className="w-full max-w-10 bg-[#C41E3A] rounded-t hover:bg-[#9B1530] transition-colors" style={{ height: `${(d.views / max) * 85}%`, minHeight: 2 }} title={`${d.day}: ${n(d.views)} views`} />
                <span className="text-[8px] text-gray-400 mt-1 truncate w-full text-center">
                  {days === 7 || data.daily.indexOf(d) % 5 === 0 ? new Date(d.day).toLocaleDateString("en-IN", { day: "numeric", month: "short" }) : " "}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          <Card className="p-4">
            <h3 className="text-xs font-bold text-gray-900 mb-3">Traffic sources</h3>
            <div className="flex h-3 rounded-full overflow-hidden mb-3">
              {(Object.keys(data.sources) as (keyof typeof SOURCE_LABEL)[]).map((k) => (
                <div key={k} style={{ width: `${(data.sources[k] / srcTotal) * 100}%`, background: SOURCE_COLOR[k] }} />
              ))}
            </div>
            <ul className="space-y-1.5">
              {(Object.keys(data.sources) as (keyof typeof SOURCE_LABEL)[]).map((k) => (
                <li key={k} className="flex items-center gap-2 text-[11px]">
                  <span className="w-2.5 h-2.5 rounded-sm" style={{ background: SOURCE_COLOR[k] }} />
                  <span className="text-gray-700 flex-1">{SOURCE_LABEL[k]}</span>
                  <span className="text-gray-900 font-semibold tabular-nums">{n(data.sources[k])}</span>
                  <span className="text-gray-400 w-12 text-right tabular-nums">{((data.sources[k] / srcTotal) * 100).toFixed(1)}%</span>
                </li>
              ))}
            </ul>
          </Card>

          <Card className="p-4">
            <h3 className="text-xs font-bold text-gray-900 mb-3">Views by category</h3>
            <ul className="space-y-2.5">
              {data.categories.map((c) => (
                <li key={c.name}>
                  <div className="flex justify-between text-[11px] mb-1">
                    <span className="text-gray-700">{c.name} <span className="text-gray-400">· {c.articles} articles</span></span>
                    <span className="font-semibold tabular-nums">{n(c.views)}</span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full" style={{ width: `${(c.views / catMax) * 100}%`, background: c.color }} />
                  </div>
                </li>
              ))}
            </ul>
          </Card>
        </div>

        <Card className="overflow-x-auto">
          <h3 className="text-xs font-bold text-gray-900 px-4 pt-4 pb-2">Top articles (all time)</h3>
          <table className="w-full">
            <thead className="bg-gray-50 border-y border-gray-200">
              <tr className="text-[10px] font-semibold text-gray-500 uppercase tracking-wider text-left">
                <th className="px-4 py-2 w-8">#</th>
                <th className="px-4 py-2">Article</th>
                <th className="px-4 py-2 hidden md:table-cell">Category</th>
                <th className="px-4 py-2 hidden md:table-cell text-right">Read time</th>
                <th className="px-4 py-2 text-right">Views</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {data.topArticles.map((a, i) => (
                <tr key={a.id} className="hover:bg-gray-50">
                  <td className="px-4 py-2 text-[11px] text-gray-400">{i + 1}</td>
                  <td className="px-4 py-2">
                    <Link href={`/news/${a.slug}`} target="_blank" className="text-[12px] font-medium text-gray-900 hover:text-[#C41E3A] line-clamp-1">
                      {a.title}
                    </Link>
                  </td>
                  <td className="px-4 py-2 text-[11px] text-gray-500 hidden md:table-cell">{a.category}</td>
                  <td className="px-4 py-2 text-[11px] text-gray-500 hidden md:table-cell text-right">{a.readTime} min</td>
                  <td className="px-4 py-2 text-[11px] font-semibold text-gray-900 text-right tabular-nums">{n(a.views)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Card>
      </div>
    </div>
  );
}
