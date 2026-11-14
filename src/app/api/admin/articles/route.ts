import { ok, pagination, readJson, requirePermission, route } from "@/lib/api";
import { createArticle, listAdminArticles } from "@/lib/services/articles";

// GET /api/admin/articles?q=&category=&status=draft|published|scheduled|breaking|featured&author=&page=&limit=
export const GET = route(async (req) => {
  const user = await requirePermission("articles");
  const url = new URL(req.url);
  const { page, limit } = pagination(url, 20, 100);
  const p = url.searchParams;
  return ok(
    await listAdminArticles({
      q: p.get("q") || undefined,
      category: p.get("category") || undefined,
      status: p.get("status") || undefined,
      author: p.get("author") || undefined,
      mine: user.role === "author" ? user.id : undefined,
      page,
      limit,
    }),
  );
});

// POST /api/admin/articles — create an article.
export const POST = route(async (req) => {
  const user = await requirePermission("articles");
  const article = await createArticle(await readJson(req), user);
  return ok({ article }, { status: 201 });
});
