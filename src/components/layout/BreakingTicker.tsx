"use client";

import { breakingNewsItems } from "@/lib/data";

export default function BreakingTicker() {
  return (
    <div className="bg-[#C41E3A] text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 flex items-center">
        <div className="flex-shrink-0 bg-[#9B1530] px-4 py-2.5 mr-4 flex items-center gap-2">
          <span className="breaking-badge w-2 h-2 bg-white rounded-full inline-block" />
          <span className="text-xs font-bold tracking-widest uppercase whitespace-nowrap">
            Breaking
          </span>
        </div>
        <div className="overflow-hidden flex-1 py-2.5">
          <div className="animate-marquee text-sm font-medium">
            {breakingNewsItems.map((item, i) => (
              <span key={i} className="mx-10">
                <span className="text-red-200 mr-2">◆</span>
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
