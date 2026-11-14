import "server-only";
import { mkdir, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import crypto from "node:crypto";

/**
 * Local-disk media storage. Files go to <project>/uploads (or UPLOAD_DIR) and are served by
 * the route handler at /uploads/[...path]. On serverless hosts with an ephemeral filesystem
 * (e.g. Vercel) swap this module for an object store (Cloudinary / S3) — the API contract
 * (saveUpload → { url, storagePath }) stays the same.
 */
export const UPLOAD_ROOT = path.resolve(process.env.UPLOAD_DIR || path.join(process.cwd(), "uploads"));

export const ALLOWED_TYPES: Record<string, string> = {
  "image/jpeg": ".jpg",
  "image/png": ".png",
  "image/webp": ".webp",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
  "image/x-icon": ".ico",
  "image/vnd.microsoft.icon": ".ico",
};
/** Raw upload limit. Photos are compressed after upload, so phone-camera files are fine. */
export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

/** Longest edge kept for uploaded photos — larger than any size the site renders (hero ≈ 830px @2x). */
const MAX_DIMENSION = 2000;
/** Raster types we re-encode. GIF (may be animated), SVG and ICO are stored untouched. */
const OPTIMISABLE = new Set(["image/jpeg", "image/png", "image/webp"]);

export interface SavedUpload {
  url: string;
  storagePath: string;
  size: number;
  width: number;
  height: number;
  type: string;
}

/**
 * Optimise a raster upload: apply EXIF rotation, cap the longest edge at MAX_DIMENSION,
 * strip metadata (camera data, GPS location) and re-encode as WebP. Falls back to the
 * original bytes if decoding fails or the result would not be smaller.
 */
async function optimise(input: Buffer, type: string) {
  if (!OPTIMISABLE.has(type)) return null;
  try {
    const sharp = (await import("sharp")).default;
    const { data, info } = await sharp(input, { failOn: "error" })
      .rotate()
      .resize({ width: MAX_DIMENSION, height: MAX_DIMENSION, fit: "inside", withoutEnlargement: true })
      .webp({ quality: 82, effort: 4 })
      .toBuffer({ resolveWithObject: true });
    return { data, width: info.width, height: info.height };
  } catch (err) {
    console.warn("[storage] image optimisation skipped:", (err as Error).message);
    return null;
  }
}

async function dimensions(input: Buffer) {
  try {
    const sharp = (await import("sharp")).default;
    const m = await sharp(input).metadata();
    return { width: m.autoOrient?.width ?? m.width ?? 0, height: m.autoOrient?.height ?? m.height ?? 0 };
  } catch {
    return { width: 0, height: 0 };
  }
}

export async function saveUpload(file: File): Promise<SavedUpload> {
  if (!ALLOWED_TYPES[file.type]) throw new Error("Unsupported file type");
  const original = Buffer.from(await file.arrayBuffer());

  const optimised = await optimise(original, file.type);
  const useOptimised = optimised && (optimised.data.length < original.length || optimised.width < MAX_DIMENSION);
  const body = useOptimised ? optimised.data : original;
  const type = useOptimised ? "image/webp" : file.type;
  const { width, height } = useOptimised ? optimised : await dimensions(original);

  const now = new Date();
  const dir = path.join(String(now.getFullYear()), String(now.getMonth() + 1).padStart(2, "0"));
  const base = path
    .basename(file.name, path.extname(file.name))
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 40);
  const fileName = `${base || "image"}-${crypto.randomBytes(4).toString("hex")}${ALLOWED_TYPES[type]}`;
  const rel = path.join(dir, fileName).split(path.sep).join("/");
  await mkdir(path.join(UPLOAD_ROOT, dir), { recursive: true });
  await writeFile(path.join(UPLOAD_ROOT, rel), body);
  return { url: `/uploads/${rel}`, storagePath: rel, size: body.length, width, height, type };
}

export async function deleteUpload(storagePath: string) {
  if (!storagePath) return;
  const full = path.resolve(UPLOAD_ROOT, storagePath);
  if (!full.startsWith(UPLOAD_ROOT)) return;
  await unlink(full).catch(() => undefined);
}
