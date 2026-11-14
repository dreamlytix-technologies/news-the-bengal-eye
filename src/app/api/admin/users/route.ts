import bcrypt from "bcryptjs";
import { ApiError, escapeRegex, ok, pagination, readJson, requirePermission, route, str } from "@/lib/api";
import { UserModel } from "@/models/User";
import { ArticleModel } from "@/models/Article";
import { toUser } from "@/lib/services/serializers";

const ROLES = ["admin", "editor", "author", "moderator"];

// GET /api/admin/users?q=&role=&page=&limit=
export const GET = route(async (req) => {
  await requirePermission("users");
  const url = new URL(req.url);
  const { page, limit, skip } = pagination(url, 20, 100);
  const q = url.searchParams.get("q");
  const role = url.searchParams.get("role");
  const filter: Record<string, unknown> = {};
  if (q) {
    const rx = new RegExp(escapeRegex(q), "i");
    filter.$or = [{ name: rx }, { email: rx }];
  }
  if (role && ROLES.includes(role)) filter.role = role;
  const [docs, total, counts] = await Promise.all([
    UserModel.find(filter).sort({ createdAt: 1 }).skip(skip).limit(limit).lean(),
    UserModel.countDocuments(filter),
    ArticleModel.aggregate<{ _id: unknown; n: number }>([{ $group: { _id: "$createdBy", n: { $sum: 1 } } }]),
  ]);
  const byUser = new Map(counts.map((c) => [String(c._id), c.n]));
  return ok({
    items: docs.map((u) => toUser(u, byUser.get(String(u._id)) ?? 0)),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
  });
});

// POST /api/admin/users { name, email, password, role, phone?, bio?, avatar? }
export const POST = route(async (req) => {
  await requirePermission("users");
  const body = await readJson(req);
  const name = str(body.name, 100);
  const email = str(body.email, 120).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  const role = ROLES.includes(String(body.role)) ? String(body.role) : "author";
  if (!name) throw new ApiError(400, "Name is required");
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "A valid email is required");
  if (password.length < 8) throw new ApiError(400, "Password must be at least 8 characters");
  const doc = await UserModel.create({
    name,
    email,
    role: role as "admin" | "editor" | "author" | "moderator",
    passwordHash: await bcrypt.hash(password, 10),
    phone: str(body.phone, 30),
    bio: str(body.bio, 500),
    avatar: str(body.avatar, 500),
  });
  return ok({ user: toUser(doc.toObject()) }, { status: 201 });
});
