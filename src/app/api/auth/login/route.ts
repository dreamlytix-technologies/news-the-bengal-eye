import bcrypt from "bcryptjs";
import { cookies } from "next/headers";
import { ApiError, clientIp, ok, rateLimit, readJson, route, str } from "@/lib/api";
import { SESSION_COOKIE, SESSION_TTL_SECONDS, signSession } from "@/lib/session";
import { UserModel } from "@/models/User";
import { fallbackAvatar } from "@/lib/format";

// POST /api/auth/login { email, password, remember? } — sets an httpOnly session cookie.
export const POST = route(async (req) => {
  rateLimit(`login:${clientIp(req)}`, 10, 15 * 60_000);
  const body = await readJson(req);
  const email = str(body.email, 120).toLowerCase();
  const password = typeof body.password === "string" ? body.password : "";
  if (!email || !password) throw new ApiError(400, "Email and password are required");

  const user = await UserModel.findOne({ email }).select("+passwordHash");
  const valid = user ? await bcrypt.compare(password, user.passwordHash) : false;
  if (!user || !valid) throw new ApiError(401, "Invalid email or password");
  if (user.status !== "active") throw new ApiError(403, "This account has been deactivated");

  user.lastLogin = new Date();
  await user.save();

  const sessionUser = {
    id: String(user._id),
    name: user.name,
    email: user.email,
    role: user.role,
    avatar: user.avatar || fallbackAvatar(user.email),
  };
  const remember = body.remember === true;
  const ttl = remember ? SESSION_TTL_SECONDS * 4 : SESSION_TTL_SECONDS;
  const token = await signSession(sessionUser, ttl);
  (await cookies()).set(SESSION_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: ttl,
  });
  return ok({ user: sessionUser });
});
