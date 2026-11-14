import { clientIp, ok, pagination, rateLimit, route } from "@/lib/api";
import { listPublicArticles } from "@/lib/services/articles";

// GET /api/search?q=keyword&category=slug&page=1&limit=12
export const GET = route(async (req) => {
  rateLimit(`search:${clientIp(req)}`, 60, 60_000);
  const url = new URL(req.url);
  const q = (url.searchParams.get("q") ?? "").trim().slice(0, 100);
  const { page, limit } = pagination(url, 12, 50);
  const results = await listPublicArticles({ q: q || undefined, category: url.searchParams.get("category") || undefined, page, limit });
  // Per-category counts for the filter pills (computed over the full result set).
  const all = q ? await listPublicArticles({ q, limit: 100 }) : { items: [] };
  const counts: Record<string, number> = {};
  for (const a of all.items) counts[a.category.slug] = (counts[a.category.slug] ?? 0) + 1;
  return ok({ ...results, q, counts });
});
