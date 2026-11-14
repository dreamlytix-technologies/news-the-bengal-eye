import { ApiError, escapeRegex, ok, pagination, readJson, requirePermission, route, str } from "@/lib/api";
import { SubscriberModel } from "@/models/Misc";
import { toSubscriber } from "@/lib/services/serializers";

// GET /api/admin/subscribers?status=active|unsubscribed&q=&page=&limit=&format=csv
export const GET = route(async (req) => {
  await requirePermission("subscribers");
  const url = new URL(req.url);
  const status = url.searchParams.get("status");
  const q = url.searchParams.get("q");
  const filter: Record<string, unknown> = {};
  if (status === "active" || status === "unsubscribed") filter.status = status;
  if (q) filter.email = new RegExp(escapeRegex(q), "i");

  if (url.searchParams.get("format") === "csv") {
    const all = await SubscriberModel.find(filter).sort({ createdAt: -1 }).lean();
    const csv = ["email,status,subscribed_at", ...all.map((s) => `${s.email},${s.status},${s.createdAt.toISOString()}`)].join("\n");
    return new Response(csv, {
      headers: {
        "Content-Type": "text/csv; charset=utf-8",
        "Content-Disposition": `attachment; filename="subscribers-${new Date().toISOString().slice(0, 10)}.csv"`,
      },
    });
  }

  const { page, limit, skip } = pagination(url, 20, 100);
  const [docs, total, active, unsubscribed] = await Promise.all([
    SubscriberModel.find(filter).sort({ createdAt: -1 }).skip(skip).limit(limit).lean(),
    SubscriberModel.countDocuments(filter),
    SubscriberModel.countDocuments({ status: "active" }),
    SubscriberModel.countDocuments({ status: "unsubscribed" }),
  ]);
  return ok({
    items: docs.map(toSubscriber),
    total,
    page,
    limit,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    counts: { all: active + unsubscribed, active, unsubscribed },
  });
});

// POST /api/admin/subscribers { email } — add manually.
export const POST = route(async (req) => {
  await requirePermission("subscribers");
  const email = str((await readJson(req)).email, 120).toLowerCase();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "Invalid email address");
  const doc = await SubscriberModel.create({ email });
  return ok({ subscriber: toSubscriber(doc.toObject()) }, { status: 201 });
});
