import { ApiError, isObjectId, ok, readJson, requirePermission, route } from "@/lib/api";
import { SubscriberModel } from "@/models/Misc";
import { toSubscriber } from "@/lib/services/serializers";

type Ctx = { params: Promise<{ id: string }> };

async function idFrom(ctx: Ctx) {
  const { id } = await ctx.params;
  if (!isObjectId(id)) throw new ApiError(404, "Subscriber not found");
  return id;
}

// PATCH /api/admin/subscribers/:id { status: "active"|"unsubscribed" }
export const PATCH = route<Ctx>(async (req, ctx) => {
  await requirePermission("subscribers");
  const { status } = await readJson(req);
  if (status !== "active" && status !== "unsubscribed") throw new ApiError(400, "Invalid status");
  const doc = await SubscriberModel.findByIdAndUpdate(await idFrom(ctx), { $set: { status } }, { new: true }).lean();
  if (!doc) throw new ApiError(404, "Subscriber not found");
  return ok({ subscriber: toSubscriber(doc) });
});

export const DELETE = route<Ctx>(async (_req, ctx) => {
  await requirePermission("subscribers");
  const res = await SubscriberModel.deleteOne({ _id: await idFrom(ctx) });
  if (!res.deletedCount) throw new ApiError(404, "Subscriber not found");
  return ok({ deleted: true });
});
