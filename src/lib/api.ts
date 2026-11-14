// Helpers for Route Handlers: JSON responses, auth guards, error mapping, pagination.
import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectDB } from "./db";
import { SESSION_COOKIE, can, verifySession, type Permission } from "./session";
import { invalidateContent } from "./cache";
import type { SessionUser } from "@/types";

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    public details?: unknown,
  ) {
    super(message);
  }
}

export function ok<T>(data: T, init?: ResponseInit) {
  return NextResponse.json(data, init);
}

export async function getSessionUser(): Promise<SessionUser | null> {
  const store = await cookies();
  return verifySession(store.get(SESSION_COOKIE)?.value);
}

/** Throws 401/403 unless the current user holds the permission. */
export async function requirePermission(permission: Permission): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) throw new ApiError(401, "Authentication required");
  if (!can(user.role, permission)) throw new ApiError(403, "You do not have permission to do this");
  return user;
}

export async function requireUser(): Promise<SessionUser> {
  const user = await getSessionUser();
  if (!user) throw new ApiError(401, "Authentication required");
  return user;
}

type Handler<C> = (req: Request, ctx: C) => Promise<Response>;

/** Wraps a route handler: connects to the DB and converts thrown errors to JSON responses. */
export function route<C = unknown>(handler: Handler<C>): Handler<C> {
  return async (req, ctx) => {
    try {
      await connectDB();
      const res = await handler(req, ctx);
      // Any successful admin write may change what the public sees: drop the read cache.
      if (req.method !== "GET" && res.ok && new URL(req.url).pathname.startsWith("/api/admin/")) invalidateContent();
      return res;
    } catch (err) {
      return errorResponse(err);
    }
  };
}

export function errorResponse(err: unknown) {
  if (err instanceof ApiError) {
    return NextResponse.json({ error: err.message, details: err.details }, { status: err.status });
  }
  if (err instanceof mongoose.Error.ValidationError) {
    return NextResponse.json({ error: "Validation failed", details: err.errors }, { status: 400 });
  }
  if (err instanceof mongoose.Error.CastError) {
    return NextResponse.json({ error: "Invalid id" }, { status: 400 });
  }
  if (typeof err === "object" && err && (err as { code?: number }).code === 11000) {
    const key = Object.keys((err as { keyValue?: object }).keyValue ?? {})[0] ?? "field";
    return NextResponse.json({ error: `A record with this ${key} already exists` }, { status: 409 });
  }
  console.error("[api]", err);
  return NextResponse.json({ error: "Internal server error" }, { status: 500 });
}

export async function readJson<T = Record<string, unknown>>(req: Request): Promise<T> {
  try {
    return (await req.json()) as T;
  } catch {
    throw new ApiError(400, "Request body must be valid JSON");
  }
}

export function pagination(url: URL, defaultLimit = 20, maxLimit = 100) {
  const page = Math.max(1, Number(url.searchParams.get("page")) || 1);
  const limit = Math.min(maxLimit, Math.max(1, Number(url.searchParams.get("limit")) || defaultLimit));
  return { page, limit, skip: (page - 1) * limit };
}

export function isObjectId(id: string): boolean {
  return mongoose.isValidObjectId(id);
}

export function escapeRegex(s: string): string {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

export function clientIp(req: Request): string {
  return (req.headers.get("x-forwarded-for") ?? "").split(",")[0].trim() || "local";
}

/** Tiny in-memory fixed-window rate limiter (per server instance). */
const buckets = new Map<string, { count: number; reset: number }>();
export function rateLimit(key: string, max: number, windowMs: number) {
  const now = Date.now();
  const b = buckets.get(key);
  if (!b || b.reset < now) {
    buckets.set(key, { count: 1, reset: now + windowMs });
    return;
  }
  b.count += 1;
  if (b.count > max) throw new ApiError(429, "Too many requests. Please try again later.");
}

export function str(v: unknown, max = 10000): string {
  return typeof v === "string" ? v.trim().slice(0, max) : "";
}

