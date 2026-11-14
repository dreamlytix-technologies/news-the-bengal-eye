import { ok, requirePermission, route } from "@/lib/api";
import { getAnalytics } from "@/lib/services/site";

// GET /api/admin/analytics?days=7|30
export const GET = route(async (req) => {
  await requirePermission("analytics");
  const days = Number(new URL(req.url).searchParams.get("days")) === 30 ? 30 : 7;
  return ok(await getAnalytics(days));
});
