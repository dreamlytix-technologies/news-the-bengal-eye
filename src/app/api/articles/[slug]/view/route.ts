import { ApiError, clientIp, ok, rateLimit, route } from "@/lib/api";
import { classifyReferrer, recordView } from "@/lib/services/site";

// POST /api/articles/:slug/view  { referrer?: string } — increments the view counter.
export const POST = route<{ params: Promise<{ slug: string }> }>(async (req, { params }) => {
  const { slug } = await params;
  const decoded = decodeURIComponent(slug);
  rateLimit(`view:${clientIp(req)}:${decoded}`, 3, 60_000);
  const body = (await req.json().catch(() => ({}))) as { referrer?: string };
  const host = new URL(req.url).hostname;
  const views = await recordView(decoded, classifyReferrer(body.referrer ?? "", host));
  if (views === null) throw new ApiError(404, "Article not found");
  return ok({ views });
});
