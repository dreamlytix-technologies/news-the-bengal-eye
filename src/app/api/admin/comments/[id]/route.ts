import { ApiError, isObjectId, ok, readJson, requirePermission, route, str } from "@/lib/api";
import { CommentModel } from "@/models/Comment";
import { toComment } from "@/lib/services/serializers";

type Ctx = { params: Promise<{ id: string }> };

async function idFrom(ctx: Ctx) {
  const { id } = await ctx.params;
  if (!isObjectId(id)) throw new ApiError(404, "Comment not found");
  return id;
}

// PATCH /api/admin/comments/:id { status?: "pending"|"approved"|"spam", reply?: string }
export const PATCH = route<Ctx>(async (req, ctx) => {
  const user = await requirePermission("comments");
  const body = await readJson(req);
  const set: Record<string, unknown> = {};
  if (body.status !== undefined) {
    if (!["pending", "approved", "spam"].includes(String(body.status))) throw new ApiError(400, "Invalid status");
    set.status = body.status;
  }
  if (body.reply !== undefined) {
    set.reply = str(body.reply, 2000);
    set.repliedBy = set.reply ? user.name : "";
    if (set.reply && body.status === undefined) set.status = "approved"; // replying approves the comment
  }
  const doc = await CommentModel.findByIdAndUpdate(await idFrom(ctx), { $set: set }, { new: true })
    .populate("article", "title slug")
    .lean();
  if (!doc) throw new ApiError(404, "Comment not found");
  return ok({ comment: toComment(doc as never) });
});

export const DELETE = route<Ctx>(async (_req, ctx) => {
  await requirePermission("comments");
  const res = await CommentModel.deleteOne({ _id: await idFrom(ctx) });
  if (!res.deletedCount) throw new ApiError(404, "Comment not found");
  return ok({ deleted: true });
});
