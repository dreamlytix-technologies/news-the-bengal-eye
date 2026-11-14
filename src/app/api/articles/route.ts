import { ok, pagination, route } from "@/lib/api";
import { listPublicArticles, type ArticleSort } from "@/lib/services/articles";

// GET /api/articles?category=sports&q=&tag=&featured=true&breaking=true&sort=latest|popular|oldest&page=1&limit=12
export const GET = route(async (req) => {
  const url = new URL(req.url);
  const { page, limit } = pagination(url, 12, 50);
  const p = url.searchParams;
  const sort = (["latest", "popular", "oldest"].includes(p.get("sort") ?? "") ? p.get("sort") : "latest") as ArticleSort;
  const data = await listPublicArticles({
    category: p.get("category") || undefined,
    q: p.get("q") || undefined,
    tag: p.get("tag") || undefined,
    featured: p.get("featured") === "true",
    breaking: p.get("breaking") === "true",
    sort,
    page,
    limit,
  });
  return ok(data);
});
