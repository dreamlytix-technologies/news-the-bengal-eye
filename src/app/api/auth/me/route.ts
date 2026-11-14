import bcrypt from "bcryptjs";
import { ApiError, ok, readJson, requireUser, route, str } from "@/lib/api";
import { UserModel } from "@/models/User";
import { toUser } from "@/lib/services/serializers";

// GET /api/auth/me — the signed-in staff member.
export const GET = route(async () => {
  const session = await requireUser();
  const user = await UserModel.findById(session.id).lean();
  if (!user || user.status !== "active") throw new ApiError(401, "Session is no longer valid");
  return ok({ user: toUser(user) });
});

// PATCH /api/auth/me { name?, phone?, bio?, avatar?, currentPassword?, newPassword? }
export const PATCH = route(async (req) => {
  const session = await requireUser();
  const body = await readJson(req);
  const user = await UserModel.findById(session.id).select("+passwordHash");
  if (!user) throw new ApiError(404, "User not found");
  for (const k of ["name", "phone", "bio", "avatar"] as const) {
    if (typeof body[k] === "string") user[k] = str(body[k], 500);
  }
  if (body.newPassword) {
    const np = String(body.newPassword);
    if (np.length < 8) throw new ApiError(400, "New password must be at least 8 characters");
    if (!(await bcrypt.compare(String(body.currentPassword ?? ""), user.passwordHash))) {
      throw new ApiError(400, "Current password is incorrect");
    }
    user.passwordHash = await bcrypt.hash(np, 10);
  }
  await user.save();
  return ok({ user: toUser(user.toObject()) });
});
