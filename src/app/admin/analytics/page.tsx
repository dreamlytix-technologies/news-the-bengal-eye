"use client";

export default function AnalyticsPage() {
  const overviewStats = [
    { label: "Total Page Views", value: "2,84,521", change: "+12.5%", trend: "up" as const },
    { label: "Unique Visitors", value: "89,340", change: "+8.2%", trend: "up" as const },
    { label: "Avg. Read Time", value: "3m 42s", change: "-2.1%", trend: "down" as const },
    { label: "Bounce Rate", value: "34.2%", change: "-5.8%", trend: "down" as const },
  ];

  const weeklyViews = [
    { label: "Mon", height: 65 },
    { label: "Tue", height: 80 },
    { label: "Wed", height: 45 },
    { label: "Thu", height: 90 },
    { label: "Fri", height: 70 },
    { label: "Sat", height: 100 },
    { label: "Sun", height: 55 },
  ];

  const topArticles = [
    { title: "Kolkata Metro East-West Corridor Finally Opens to Public", views: "12,450", readTime: "4m 12s", engagement: 92 },
    { title: "Bengal Assembly Passes New Education Reform Bill", views: "8,320", readTime: "5m 30s", engagement: 85 },
    { title: "Durga Puja 2026: Top 10 Pandals You Cannot Miss", views: "7,890", readTime: "3m 45s", engagement: 78 },
    { title: "ISL: Mohun Bagan Clinches Derby Win Over East Bengal", views: "6,540", readTime: "2m 58s", engagement: 74 },
    { title: "Sundarbans Tiger Count Rises to Record High", views: "5,210", readTime: "4m 05s", engagement: 68 },
    { title: "New IT Hub Planned for Salt Lake Sector V Expansion", views: "4,780", readTime: "3m 22s", engagement: 61 },
    { title: "Monsoon Floods Displace Thousands in North Bengal Districts", views: "4,120", readTime: "6m 10s", engagement: 55 },
    { title: "Rasgulla vs Rosogolla: The Great Bengali Sweet Debate Returns", views: "3,650", readTime: "2m 40s", engagement: 48 },
  ];

  const trafficSources = [
    { label: "Direct", percentage: 35, color: "bg-[#C41E3A]" },
    { label: "Google Search", percentage: 28, color: "bg-[#C41E3A]/80" },
    { label: "Social Media", percentage: 22, color: "bg-[#C41E3A]/60" },
    { label: "Referral", percentage: 10, color: "bg-[#C41E3A]/40" },
    { label: "Email", percentage: 5, color: "bg-[#C41E3A]/25" },
  ];

  const topCategories = [
    { name: "Sports", articles: 48, views: "62,340", percent: 100 },
    { name: "Technology", articles: 35, views: "45,120", percent: 72 },
    { name: "Politics", articles: 42, views: "41,800", percent: 67 },
    { name: "Social Media", articles: 28, views: "33,560", percent: 54 },
    { name: "Local News", articles: 56, views: "29,700", percent: 48 },
  ];

  return (
    <div className="flex-1 overflow-auto">
      {/* Sticky Header */}
      <div className="sticky top-0 z-10 bg-gray-50/95 backdrop-blur-sm px-5 pt-5 pb-4">
        <p className="text-[10px] text-gray-400 uppercase tracking-widest mb-0.5">Reports</p>
        <h1
          className="text-lg font-bold text-gray-900"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          Analytics
        </h1>
        <p className="text-[11px] text-gray-500 mt-0.5">Traffic and content performance</p>
      </div>

      <div className="px-5 pb-5 space-y-4">
        {/* Overview Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
          {overviewStats.map((stat) => (
            <div
              key={stat.label}
              className="bg-white rounded-xl p-4 shadow-sm"
            >
              <p className="text-[10px] text-gray-500 uppercase tracking-wider font-medium">
                {stat.label}
              </p>
              <p
                className="text-xl font-bold text-gray-900 mt-1"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                {stat.value}
              </p>
              <p
                className={`text-[10px] font-semibold mt-1.5 flex items-center gap-0.5 ${
                  stat.trend === "up" ? "text-emerald-600" : "text-red-500"
                }`}
              >
                {stat.trend === "up" ? (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 15l7-7 7 7" />
                  </svg>
                ) : (
                  <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 9l-7 7-7-7" />
                  </svg>
                )}
                {stat.change}
              </p>
            </div>
          ))}
        </div>

        {/* Traffic Chart */}
        <div className="bg-white rounded-xl p-5 shadow-sm">
          <div className="flex items-center gap-2 mb-5">
            <div className="w-1.5 h-4 bg-[#C41E3A] rounded-full" />
            <h3
              className="text-xs font-bold text-gray-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Page Views (Last 30 Days)
            </h3>
          </div>
          <div className="flex items-end justify-between gap-3 h-40">
            {weeklyViews.map((day) => (
              <div key={day.label} className="flex-1 flex flex-col items-center gap-2">
                <div className="w-full flex justify-center">
                  <div
                    className="w-full max-w-[40px] rounded-t-md transition-all"
                    style={{
                      height: `${(day.height / 100) * 128}px`,
                      backgroundColor: `rgba(196, 30, 58, ${0.3 + (day.height / 100) * 0.7})`,
                    }}
                  />
                </div>
                <span className="text-[10px] text-gray-500 font-medium">{day.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Top Articles */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="px-5 py-3 border-b border-gray-100 flex items-center gap-2">
            <div className="w-1.5 h-4 bg-[#C41E3A] rounded-full" />
            <h3
              className="text-xs font-bold text-gray-900"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              Top Articles
            </h3>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-gray-100">
                  <th className="px-5 py-2.5 text-[10px] text-gray-400 uppercase tracking-wider font-semibold w-8">#</th>
                  <th className="px-3 py-2.5 text-[10px] text-gray-400 uppercase tracking-wider font-semibold">Article Title</th>
                  <th className="px-3 py-2.5 text-[10px] text-gray-400 uppercase tracking-wider font-semibold text-right">Views</th>
                  <th className="px-3 py-2.5 text-[10px] text-gray-400 uppercase tracking-wider font-semibold text-right hidden sm:table-cell">Read Time</th>
                  <th className="px-5 py-2.5 text-[10px] text-gray-400 uppercase tracking-wider font-semibold w-32 hidden md:table-cell">Engagement</th>
                </tr>
              </thead>
              <tbody>
                {topArticles.map((article, i) => (
                  <tr
                    key={i}
                    className={`hover:bg-gray-50/80 transition-colors ${
                      i < topArticles.length - 1 ? "border-b border-gray-50" : ""
                    }`}
                  >
                    <td className="px-5 py-2.5 text-[10px] font-bold text-gray-300">
                      {String(i + 1).padStart(2, "0")}
                    </td>
                    <td className="px-3 py-2.5 text-[11px] font-semibold text-gray-800 max-w-xs truncate">
                      {article.title}
                    </td>
                    <td className="px-3 py-2.5 text-[11px] font-semibold text-gray-700 text-right tabular-nums">
                      {article.views}
                    </td>
                    <td className="px-3 py-2.5 text-[11px] text-gray-500 text-right tabular-nums hidden sm:table-cell">
                      {article.readTime}
                    </td>
                    <td className="px-5 py-2.5 hidden md:table-cell">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-1.5 bg-gray-100 rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${article.engagement}%`,
                              backgroundColor:
                                article.engagement >= 80
                                  ? "#10b981"
                                  : article.engagement >= 60
                                  ? "#f59e0b"
                                  : "#ef4444",
                            }}
                          />
                        </div>
                        <span className="text-[10px] text-gray-400 font-medium tabular-nums w-7 text-right">
                          {article.engagement}%
                        </span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Bottom grid: Traffic Sources + Top Categories */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* Traffic Sources */}
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-4 bg-[#C41E3A] rounded-full" />
              <h3
                className="text-xs font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Traffic Sources
              </h3>
            </div>
            <div className="space-y-3">
              {trafficSources.map((source) => (
                <div key={source.label}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-medium text-gray-700">{source.label}</span>
                    <span className="text-[11px] font-semibold text-gray-900 tabular-nums">
                      {source.percentage}%
                    </span>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className={`h-full rounded-full ${source.color}`}
                      style={{ width: `${source.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Top Categories */}
          <div className="bg-white rounded-xl p-5 shadow-sm">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-1.5 h-4 bg-[#C41E3A] rounded-full" />
              <h3
                className="text-xs font-bold text-gray-900"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                Top Categories
              </h3>
            </div>
            <div className="space-y-3">
              {topCategories.map((cat) => (
                <div key={cat.name}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-[11px] font-semibold text-gray-800">{cat.name}</span>
                    <div className="flex items-center gap-3">
                      <span className="text-[10px] text-gray-400">
                        {cat.articles} articles
                      </span>
                      <span className="text-[11px] font-semibold text-gray-700 tabular-nums">
                        {cat.views} views
                      </span>
                    </div>
                  </div>
                  <div className="h-2 bg-gray-100 rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#C41E3A]"
                      style={{
                        width: `${cat.percent}%`,
                        opacity: 0.4 + (cat.percent / 100) * 0.6,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
