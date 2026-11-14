import { ApiError, isObjectId, ok, readJson, requirePermission, route } from "@/lib/api";
import { deleteArticles } from "@/lib/services/articles";
import { ArticleModel } from "@/models/Article";
import { can } from "@/lib/session";

// POST /api/admin/articles/bulk { action: "delete"|"publish"|"draft"|"feature"|"unfeature"|"breaking"|"unbreaking", ids: string[] }
export const POST = route(async (req) => {
  const user = await requirePermission("articles");
  const body = await readJson<{ action?: string; ids?: unknown }>(req);
  const ids = Array.isArray(body.ids) ? body.ids.map(String).filter(isObjectId) : [];
  if (!ids.length) throw new ApiError(400, "No articles selected");

  if (body.action === "delete") return ok({ affected: await deleteArticles(ids, user) });
  if (!can(user.role, "publish")) throw new ApiError(403, "Only editors and admins can change article status");

  const filter = { _id: { $in: ids } };
  let res;
  switch (body.action) {
    case "publish":
      await ArticleModel.updateMany({ ...filter, $or: [{ publishedAt: null }, { publishedAt: { $gt: new Date() } }] }, { $set: { publishedAt: new Date() } });
      res = await ArticleModel.updateMany(filter, { $set: { status: "published", scheduledAt: null } });
      break;
    case "draft":
      res = await ArticleModel.updateMany(filter, { $set: { status: "draft", publishedAt: null, scheduledAt: null } });
      break;
    case "feature":
    case "unfeature":
      res = await ArticleModel.updateMany(filter, { $set: { isFeatured: body.action === "feature" } });
      break;
    case "breaking":
    case "unbreaking":
      res = await ArticleModel.updateMany(filter, { $set: { isBreaking: body.action === "breaking" } });
      break;
    default:
      throw new ApiError(400, "Unknown action");
  }
  return ok({ affected: res.modifiedCount });
});
