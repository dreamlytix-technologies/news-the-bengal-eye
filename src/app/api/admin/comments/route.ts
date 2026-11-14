import { escapeRegex, ok, pagination, requirePermission, route } from "@/lib/api";
import { CommentModel } from "@/models/Comment";
import { toComment } from "@/lib/services/serializers";

// GET /api/admin/comments?status=pending|approved|spam&q=&page=&limit=
export const GET = route(async (req) => {
  await requirePermission("comments");
  const url = new URL(req.url);
  const { page, limit, skip } = pagination(url, 20, 100);
  const status = url.searchParams.get("status");
  const q = url.searchParams.get("q");
  const filter: Record<string, unknown> = {};
  if (status && ["pending", "approved", "spam"].includes(status)) filter.status = status;
  if (q) {
    const rx = new RegExp(escapeRegex(q), "i");
    filter.$or = [{ name: rx }, { email: rx }, { content: rx }];
  }
  const [docs, total, counts] = await Promise.all([
    CommentModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).populate("article", "title slug").lean(),
    CommentModel.countDocuments(filter),
    CommentModel.aggregate<{ _id: string; n: number }>([{ $group: { _id: "$status", n: { $sum: 1 } } }]),
  ]);
  const byStatus = Object.fromEntries(counts.map((c) => [c._id, c.n]));
  return ok({
    items: docs.map((d) => toComment(d as never)),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    counts: {
      all: counts.reduce((a, c) => a + c.n, 0),
      pending: byStatus.pending ?? 0,
      approved: byStatus.approved ?? 0,
      spam: byStatus.spam ?? 0,
    },
  });
});
