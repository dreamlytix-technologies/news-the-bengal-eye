import bcrypt from "bcryptjs";
import { ApiError, isObjectId, ok, readJson, requirePermission, route, str } from "@/lib/api";
import { UserModel } from "@/models/User";
import { toUser } from "@/lib/services/serializers";

type Ctx = { params: Promise<{ id: string }> };
const ROLES = ["admin", "editor", "author", "moderator"];

async function idFrom(ctx: Ctx) {
  const { id } = await ctx.params;
  if (!isObjectId(id)) throw new ApiError(404, "User not found");
  return id;
}

async function assertNotLastAdmin(id: string) {
  const target = await UserModel.findById(id).lean();
  if (target?.role === "admin" && target.status === "active") {
    const admins = await UserModel.countDocuments({ role: "admin", status: "active" });
    if (admins <= 1) throw new ApiError(409, "At least one active admin is required");
  }
}

// PATCH /api/admin/users/:id { name?, email?, role?, status?, phone?, bio?, avatar?, password? }
export const PATCH = route<Ctx>(async (req, ctx) => {
  const me = await requirePermission("users");
  const id = await idFrom(ctx);
  const body = await readJson(req);
  const user = await UserModel.findById(id).select("+passwordHash");
  if (!user) throw new ApiError(404, "User not found");

  const demoting = (body.role !== undefined && body.role !== "admin") || body.status === "inactive";
  if (demoting && user.role === "admin") await assertNotLastAdmin(id);
  if (id === me.id && body.status === "inactive") throw new ApiError(409, "You cannot deactivate your own account");

  if (body.name !== undefined) user.name = str(body.name, 100) || user.name;
  if (body.email !== undefined) {
    const email = str(body.email, 120).toLowerCase();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "Invalid email");
    user.email = email;
  }
  if (body.role !== undefined) {
    if (!ROLES.includes(String(body.role))) throw new ApiError(400, "Invalid role");
    user.role = body.role as typeof user.role;
  }
  if (body.status !== undefined) {
    if (body.status !== "active" && body.status !== "inactive") throw new ApiError(400, "Invalid status");
    user.status = body.status;
  }
  for (const k of ["phone", "bio", "avatar"] as const) if (body[k] !== undefined) user[k] = str(body[k], 500);
  if (body.password) {
    if (String(body.password).length < 8) throw new ApiError(400, "Password must be at least 8 characters");
    user.passwordHash = await bcrypt.hash(String(body.password), 10);
  }
  await user.save();
  return ok({ user: toUser(user.toObject()) });
});

export const DELETE = route<Ctx>(async (_req, ctx) => {
  const me = await requirePermission("users");
  const id = await idFrom(ctx);
  if (id === me.id) throw new ApiError(409, "You cannot delete your own account");
  await assertNotLastAdmin(id);
  const res = await UserModel.deleteOne({ _id: id });
  if (!res.deletedCount) throw new ApiError(404, "User not found");
  return ok({ deleted: true });
});
