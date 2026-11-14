import Link from "next/link";
import { toBnDigits } from "@/lib/format";

/** URL-driven pagination for public listing pages (?page=N, other params preserved). */
export default function PageLinks({
  page,
  totalPages,
  basePath,
  params = {},
  color = "#C41E3A",
}: {
  page: number;
  totalPages: number;
  basePath: string;
  params?: Record<string, string | undefined>;
  color?: string;
}) {
  if (totalPages <= 1) return null;
  const href = (p: number) => {
    const sp = new URLSearchParams();
    for (const [k, v] of Object.entries(params)) if (v) sp.set(k, v);
    if (p > 1) sp.set("page", String(p));
    const qs = sp.toString();
    return qs ? `${basePath}?${qs}` : basePath;
  };
  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter(
    (p) => p === 1 || p === totalPages || Math.abs(p - page) <= 2,
  );
  const btn = "px-4 py-2 text-sm border border-gray-200 rounded-lg hover:border-[#C41E3A] hover:text-[#C41E3A] transition-colors";
  return (
    <nav className="flex items-center justify-center gap-2 py-6 border-t border-gray-200 flex-wrap" aria-label="পৃষ্ঠা">
      {page > 1 ? (
        <Link href={href(page - 1)} className={btn}>
          ← আগের পাতা
        </Link>
      ) : (
        <span className={`${btn} opacity-40 pointer-events-none`}>← আগের পাতা</span>
      )}
      {pages.map((p, i) => (
        <span key={p} className="flex items-center gap-2">
          {i > 0 && p - pages[i - 1] > 1 && <span className="text-gray-400">…</span>}
          <Link
            href={href(p)}
            aria-current={p === page ? "page" : undefined}
            className={`w-10 h-10 text-sm rounded-lg font-medium flex items-center justify-center transition-colors ${
              p === page ? "text-white" : "border border-gray-200 text-gray-600 hover:border-gray-400"
            }`}
            style={p === page ? { background: color } : undefined}
          >
            {toBnDigits(p)}
          </Link>
        </span>
      ))}
      {page < totalPages ? (
        <Link href={href(page + 1)} className={btn}>
          পরের পাতা →
        </Link>
      ) : (
        <span className={`${btn} opacity-40 pointer-events-none`}>পরের পাতা →</span>
      )}
    </nav>
  );
}
