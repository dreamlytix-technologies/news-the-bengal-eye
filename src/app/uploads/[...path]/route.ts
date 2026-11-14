import { readFile } from "node:fs/promises";
import path from "node:path";
import { ALLOWED_TYPES, UPLOAD_ROOT } from "@/lib/storage";

const TYPES: Record<string, string> = Object.fromEntries(Object.entries(ALLOWED_TYPES).map(([t, e]) => [e, t]));

// GET /uploads/2026/11/photo-ab12cd34.jpg — serves locally stored media.
export async function GET(_req: Request, ctx: { params: Promise<{ path: string[] }> }) {
  const parts = (await ctx.params).path;
  const full = path.resolve(UPLOAD_ROOT, ...parts);
  if (!full.startsWith(UPLOAD_ROOT + path.sep)) return new Response("Not found", { status: 404 });
  try {
    const data = await readFile(full);
    return new Response(new Uint8Array(data), {
      headers: {
        "Content-Type": TYPES[path.extname(full).toLowerCase()] ?? "application/octet-stream",
        "Cache-Control": "public, max-age=31536000, immutable",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch {
    return new Response("Not found", { status: 404 });
  }
}
