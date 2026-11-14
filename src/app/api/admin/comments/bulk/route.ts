import { ApiError, isObjectId, ok, readJson, requirePermission, route } from "@/lib/api";
import { CommentModel } from "@/models/Comment";

// POST /api/admin/comments/bulk { action: "approve"|"spam"|"pending"|"delete", ids?: string[], allPending?: boolean }
export const POST = route(async (req) => {
  await requirePermission("comments");
  const body = await readJson<{ action?: string; ids?: unknown; allPending?: boolean }>(req);
  const filter: Record<string, unknown> = body.allPending
    ? { status: "pending" }
    : { _id: { $in: (Array.isArray(body.ids) ? body.ids.map(String) : []).filter(isObjectId) } };
  if (!body.allPending && !(filter._id as { $in: string[] }).$in.length) {
    throw new ApiError(400, "No comments selected");
  }
  if (body.action === "delete") return ok({ affected: (await CommentModel.deleteMany(filter)).deletedCount });
  const status = { approve: "approved", spam: "spam", pending: "pending" }[body.action ?? ""];
  if (!status) throw new ApiError(400, "Unknown action");
  return ok({ affected: (await CommentModel.updateMany(filter, { $set: { status } })).modifiedCount });
});
