import { ApiError, escapeRegex, ok, pagination, requirePermission, route } from "@/lib/api";
import { MediaModel } from "@/models/Misc";
import { toMedia } from "@/lib/services/serializers";
import { ALLOWED_TYPES, MAX_UPLOAD_BYTES, saveUpload } from "@/lib/storage";

// GET /api/admin/media?q=&page=&limit=
export const GET = route(async (req) => {
  await requirePermission("media");
  const url = new URL(req.url);
  const { page, limit, skip } = pagination(url, 48, 200);
  const q = url.searchParams.get("q");
  const filter = q ? { $or: [{ name: new RegExp(escapeRegex(q), "i") }, { alt: new RegExp(escapeRegex(q), "i") }] } : {};
  const [docs, total, size] = await Promise.all([
    MediaModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    MediaModel.countDocuments(filter),
    MediaModel.aggregate<{ s: number }>([{ $group: { _id: null, s: { $sum: "$size" } } }]),
  ]);
  return ok({
    items: docs.map(toMedia),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    totalSize: size[0]?.s ?? 0,
  });
});

// POST /api/admin/media (multipart/form-data) — fields: file (one or more), alt?, width?, height?
// Or JSON { url, name?, alt? } to register a remote image.
export const POST = route(async (req) => {
  const user = await requirePermission("media");
  const type = req.headers.get("content-type") ?? "";

  if (type.includes("application/json")) {
    const body = (await req.json()) as { url?: string; name?: string; alt?: string };
    if (!body.url || !/^https?:\/\//.test(body.url)) throw new ApiError(400, "A valid image URL is required");
    const doc = await MediaModel.create({
      name: body.name || body.url.split("/").pop() || "image",
      url: body.url,
      alt: body.alt ?? "",
      uploadedBy: user.name,
    });
    return ok({ items: [toMedia(doc.toObject())] }, { status: 201 });
  }

  const form = await req.formData();
  const files = form.getAll("file").filter((f): f is File => f instanceof File);
  if (!files.length) throw new ApiError(400, "No file uploaded");
  const widths = form.getAll("width").map(Number);
  const heights = form.getAll("height").map(Number);
  const created = [];
  for (const [i, file] of files.entries()) {
    if (!ALLOWED_TYPES[file.type]) throw new ApiError(415, `${file.name}: only JPG, PNG, WEBP, GIF, SVG or ICO images are allowed`);
    if (file.size > MAX_UPLOAD_BYTES) throw new ApiError(413, `${file.name}: file is larger than ${MAX_UPLOAD_BYTES / 1024 / 1024} MB`);
    // Photos are resized (max 2000px), stripped of metadata and stored as WebP.
    const saved = await saveUpload(file);
    const doc = await MediaModel.create({
      name: file.name,
      url: saved.url,
      storagePath: saved.storagePath,
      size: saved.size,
      width: saved.width || widths[i] || 0,
      height: saved.height || heights[i] || 0,
      type: saved.type,
      alt: String(form.get("alt") ?? ""),
      uploadedBy: user.name,
    });
    created.push(toMedia(doc.toObject()));
  }
  return ok({ items: created }, { status: 201 });
});
