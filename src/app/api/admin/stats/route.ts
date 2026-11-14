import { ok, requireUser, route } from "@/lib/api";
import { getDashboardStats } from "@/lib/services/site";
import { listAdminArticles } from "@/lib/services/articles";
import { CommentModel } from "@/models/Comment";
import { toComment } from "@/lib/services/serializers";
import { can } from "@/lib/session";

// GET /api/admin/stats — dashboard numbers, recent articles and pending comments.
export const GET = route(async () => {
  const user = await requireUser();
  const [stats, recent, pending] = await Promise.all([
    getDashboardStats(),
    can(user.role, "articles")
      ? listAdminArticles({ page: 1, limit: 6, mine: user.role === "author" ? user.id : undefined })
      : Promise.resolve({ items: [] }),
    can(user.role, "comments")
      ? CommentModel.find({ status: "pending" }).sort({ createdAt: -1 }).limit(5).populate("article", "title slug").lean()
      : Promise.resolve([]),
  ]);
  return ok({ stats, recentArticles: recent.items, pendingComments: pending.map((c) => toComment(c as never)) });
});
