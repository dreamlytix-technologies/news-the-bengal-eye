import { ApiError, isObjectId, ok, readJson, requirePermission, route } from "@/lib/api";
import { deleteArticles, getAdminArticle, updateArticle } from "@/lib/services/articles";

type Ctx = { params: Promise<{ id: string }> };

async function idFrom(ctx: Ctx) {
  const { id } = await ctx.params;
  if (!isObjectId(id)) throw new ApiError(404, "Article not found");
  return id;
}

export const GET = route<Ctx>(async (_req, ctx) => {
  const user = await requirePermission("articles");
  const article = await getAdminArticle(await idFrom(ctx));
  if (!article) throw new ApiError(404, "Article not found");
  void user;
  return ok({ article });
});

export const PATCH = route<Ctx>(async (req, ctx) => {
  const user = await requirePermission("articles");
  return ok({ article: await updateArticle(await idFrom(ctx), await readJson(req), user) });
});

export const DELETE = route<Ctx>(async (_req, ctx) => {
  const user = await requirePermission("articles");
  const n = await deleteArticles([await idFrom(ctx)], user);
  if (!n) throw new ApiError(404, "Article not found");
  return ok({ deleted: n });
});
