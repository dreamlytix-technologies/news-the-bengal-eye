import { ApiError, isObjectId, ok, readJson, requirePermission, route, str } from "@/lib/api";
import { MediaModel } from "@/models/Misc";
import { toMedia } from "@/lib/services/serializers";
import { deleteUpload } from "@/lib/storage";

type Ctx = { params: Promise<{ id: string }> };

async function idFrom(ctx: Ctx) {
  const { id } = await ctx.params;
  if (!isObjectId(id)) throw new ApiError(404, "Media not found");
  return id;
}

// PATCH /api/admin/media/:id { name?, alt? }
export const PATCH = route<Ctx>(async (req, ctx) => {
  await requirePermission("media");
  const body = await readJson(req);
  const set: Record<string, string> = {};
  if (body.name !== undefined) set.name = str(body.name, 200);
  if (body.alt !== undefined) set.alt = str(body.alt, 300);
  const doc = await MediaModel.findByIdAndUpdate(await idFrom(ctx), { $set: set }, { new: true }).lean();
  if (!doc) throw new ApiError(404, "Media not found");
  return ok({ media: toMedia(doc) });
});

// DELETE /api/admin/media/:id — removes the record and the stored file.
export const DELETE = route<Ctx>(async (_req, ctx) => {
  await requirePermission("media");
  const doc = await MediaModel.findByIdAndDelete(await idFrom(ctx)).lean();
  if (!doc) throw new ApiError(404, "Media not found");
  await deleteUpload(doc.storagePath);
  return ok({ deleted: true });
});
