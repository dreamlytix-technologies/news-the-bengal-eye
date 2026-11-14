import { ApiError, isObjectId, ok, readJson, requirePermission, route, str } from "@/lib/api";
import { CategoryModel } from "@/models/Category";
import { ArticleModel } from "@/models/Article";
import { toCategory } from "@/lib/services/serializers";
import { slugify } from "@/lib/format";

type Ctx = { params: Promise<{ id: string }> };

async function load(ctx: Ctx) {
  const { id } = await ctx.params;
  const doc = isObjectId(id) ? await CategoryModel.findById(id) : null;
  if (!doc) throw new ApiError(404, "Category not found");
  return doc;
}

// PATCH /api/admin/categories/:id
export const PATCH = route<Ctx>(async (req, ctx) => {
  await requirePermission("categories");
  const doc = await load(ctx);
  const body = await readJson(req);
  if (body.name !== undefined) {
    const name = str(body.name, 80);
    if (!name) throw new ApiError(400, "Name cannot be empty");
    doc.name = name;
  }
  if (body.slug !== undefined) doc.slug = slugify(str(body.slug, 80) || doc.name);
  if (body.description !== undefined) doc.description = str(body.description, 500);
  for (const k of ["color", "bgColor"] as const) {
    if (body[k] !== undefined && /^#[0-9a-f]{6,8}$/i.test(str(body[k]))) doc[k] = str(body[k]);
  }
  if (body.order !== undefined && Number.isFinite(Number(body.order))) doc.order = Number(body.order);
  await doc.save();
  const count = await ArticleModel.countDocuments({ category: doc._id });
  return ok({ category: toCategory(doc.toObject(), count) });
});

// DELETE /api/admin/categories/:id?moveTo=<categoryId> — articles must be moved first or via moveTo.
export const DELETE = route<Ctx>(async (req, ctx) => {
  await requirePermission("categories");
  const doc = await load(ctx);
  const moveTo = new URL(req.url).searchParams.get("moveTo");
  const count = await ArticleModel.countDocuments({ category: doc._id });
  if (count > 0) {
    if (!moveTo || !isObjectId(moveTo) || moveTo === String(doc._id) || !(await CategoryModel.exists({ _id: moveTo }))) {
      throw new ApiError(409, `This category has ${count} articles. Choose a category to move them to.`, { count });
    }
    await ArticleModel.updateMany({ category: doc._id }, { $set: { category: moveTo } });
  }
  await doc.deleteOne();
  return ok({ deleted: true, moved: count });
});
