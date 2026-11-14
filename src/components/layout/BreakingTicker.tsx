import Link from "next/link";

export default function BreakingTicker({ items }: { items: { title: string; slug: string }[] }) {
  return (
    <div className="bg-[#C41E3A] text-white overflow-hidden relative">
      <div className="max-w-7xl mx-auto px-4 flex items-center">
        <div className="flex-shrink-0 bg-[#9B1530] px-4 py-2.5 mr-4 flex items-center gap-2">
          <span className="breaking-badge w-2 h-2 bg-white rounded-full inline-block" />
          <span className="text-xs font-bold tracking-wider whitespace-nowrap">ব্রেকিং নিউজ</span>
        </div>
        <div className="overflow-hidden flex-1 py-2.5">
          <div className="animate-marquee text-sm font-medium">
            {items.map((item) => (
              <Link key={item.slug} href={`/news/${item.slug}`} className="mx-10 hover:underline">
                <span className="text-red-200 mr-2">◆</span>
                {item.title}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
