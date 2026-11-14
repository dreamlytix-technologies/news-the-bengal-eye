import { ApiError, ok, readJson, requirePermission, route, str } from "@/lib/api";
import { CategoryModel } from "@/models/Category";
import { listCategories } from "@/lib/services/site";
import { toCategory } from "@/lib/services/serializers";
import { slugify } from "@/lib/format";

// GET /api/admin/categories — all categories with total (not just published) article counts.
export const GET = route(async () => {
  await requirePermission("articles");
  return ok({ items: await listCategories(false) });
});

// POST /api/admin/categories { name, slug?, description?, color?, bgColor?, order? }
export const POST = route(async (req) => {
  await requirePermission("categories");
  const body = await readJson(req);
  const name = str(body.name, 80);
  if (!name) throw new ApiError(400, "Name is required");
  const slug = slugify(str(body.slug, 80) || name);
  const color = /^#[0-9a-f]{6}$/i.test(str(body.color)) ? str(body.color) : "#C41E3A";
  const count = await CategoryModel.countDocuments();
  const doc = await CategoryModel.create({
    name,
    slug,
    description: str(body.description, 500),
    color,
    bgColor: /^#[0-9a-f]{6}$/i.test(str(body.bgColor)) ? str(body.bgColor) : `${color}14`,
    order: Number(body.order) || count + 1,
  });
  return ok({ category: toCategory(doc.toObject()) }, { status: 201 });
});
