// Client- and server-safe formatting helpers for a Bengali-language site.

const BN_DIGITS = ["০", "১", "২", "৩", "৪", "৫", "৬", "৭", "৮", "৯"];

/** Convert ASCII digits in a string/number to Bengali digits. */
export function toBnDigits(input: string | number): string {
  return String(input).replace(/[0-9]/g, (d) => BN_DIGITS[Number(d)]);
}

/** Compact Bengali number, e.g. 124500 → ১.২ লাখ */
export function bnCompact(n: number): string {
  if (n >= 10_000_000) return `${toBnDigits((n / 10_000_000).toFixed(1))} কোটি`;
  if (n >= 100_000) return `${toBnDigits((n / 100_000).toFixed(1))} লাখ`;
  if (n >= 1000) return `${toBnDigits((n / 1000).toFixed(1))} হাজার`;
  return toBnDigits(n);
}

const TZ = "Asia/Kolkata";

/** ১৩ নভেম্বর, ২০২৬ */
export function bnDate(iso: string | Date | null | undefined): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("bn-IN", { day: "numeric", month: "long", year: "numeric", timeZone: TZ });
}

/** শুক্রবার, ১৩ নভেম্বর, ২০২৬ */
export function bnDateLong(iso: string | Date | null | undefined): string {
  if (!iso) return "";
  return new Date(iso).toLocaleDateString("bn-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  });
}

/** ১৩ নভেম্বর, ২০২৬, সকাল ৯:৩০ */
export function bnDateTime(iso: string | Date | null | undefined): string {
  if (!iso) return "";
  return new Date(iso).toLocaleString("bn-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: TZ,
  });
}

/** "৩ ঘণ্টা আগে" style relative time. */
export function bnTimeAgo(iso: string | Date | null | undefined): string {
  if (!iso) return "";
  const diff = Date.now() - new Date(iso).getTime();
  const min = Math.round(diff / 60000);
  if (min < 1) return "এইমাত্র";
  if (min < 60) return `${toBnDigits(min)} মিনিট আগে`;
  const hr = Math.round(min / 60);
  if (hr < 24) return `${toBnDigits(hr)} ঘণ্টা আগে`;
  const day = Math.round(hr / 24);
  if (day < 30) return `${toBnDigits(day)} দিন আগে`;
  return bnDate(iso);
}

/** Short English date for admin tables, e.g. 13 Nov 2026 */
export function enDate(iso: string | Date | null | undefined): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric", timeZone: TZ });
}

export function enDateTime(iso: string | Date | null | undefined): string {
  if (!iso) return "—";
  return new Date(iso).toLocaleString("en-IN", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
    timeZone: TZ,
  });
}

/**
 * URL slug that keeps Bengali (and other Unicode) letters, so Bengali headlines
 * still produce a readable slug. Falls back to a timestamp when nothing is left.
 */
export function slugify(input: string): string {
  const slug = input
    .normalize("NFC")
    .toLowerCase()
    .replace(/[^\p{L}\p{M}\p{N}\s-]/gu, "")
    .trim()
    .replace(/[\s_]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 90);
  return slug || `news-${Date.now().toString(36)}`;
}

/** Estimated reading time in minutes (Bengali prose ≈ 180 words/minute). */
export function readingTime(html: string): number {
  const words = html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 180));
}

export function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  if (bytes >= 1024) return `${Math.round(bytes / 1024)} KB`;
  return `${bytes} B`;
}

/** Deterministic avatar URL for people without one (comments, users). */
export function fallbackAvatar(seed: string): string {
  return `https://api.dicebear.com/9.x/notionists/png?seed=${encodeURIComponent(seed || "user")}&size=128&backgroundColor=f3f4f6`;
}
