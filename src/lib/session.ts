// JWT session helpers that work in both Proxy and the Node.js runtime (no DB access here).
import { SignJWT, jwtVerify } from "jose";
import type { SessionUser, UserRole } from "@/types";

export const SESSION_COOKIE = "tbe_session";
export const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function secretKey(): Uint8Array {
  const secret = process.env.AUTH_SECRET;
  if (!secret) {
    if (process.env.NODE_ENV === "production") throw new Error("AUTH_SECRET must be set in production");
    return new TextEncoder().encode("dev-only-insecure-secret-change-me");
  }
  return new TextEncoder().encode(secret);
}

export async function signSession(user: SessionUser, ttlSeconds = SESSION_TTL_SECONDS): Promise<string> {
  return new SignJWT({ name: user.name, email: user.email, role: user.role, avatar: user.avatar })
    .setProtectedHeader({ alg: "HS256" })
    .setSubject(user.id)
    .setIssuedAt()
    .setExpirationTime(`${ttlSeconds}s`)
    .sign(secretKey());
}

export async function verifySession(token: string | undefined | null): Promise<SessionUser | null> {
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secretKey(), { algorithms: ["HS256"] });
    if (!payload.sub) return null;
    return {
      id: payload.sub,
      name: String(payload.name ?? ""),
      email: String(payload.email ?? ""),
      role: payload.role as UserRole,
      avatar: String(payload.avatar ?? ""),
    };
  } catch {
    return null;
  }
}

export { PERMISSIONS, can, type Permission } from "./permissions";
