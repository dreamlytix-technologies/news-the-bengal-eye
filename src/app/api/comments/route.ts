import { ApiError, clientIp, isObjectId, ok, rateLimit, readJson, route, str } from "@/lib/api";
import { ArticleModel } from "@/models/Article";
import { CommentModel } from "@/models/Comment";
import { publicFilter } from "@/lib/services/articles";
import { invalidateContent } from "@/lib/cache";
import { getSettings, listApprovedComments } from "@/lib/services/site";

async function findArticle(ref: string) {
  const filter: Record<string, unknown> = isObjectId(ref) ? { _id: ref } : { slug: decodeURIComponent(ref) };
  return ArticleModel.findOne(publicFilter(filter)).lean<{ _id: import("mongoose").Types.ObjectId }>();
}

// GET /api/comments?article=<id|slug> — approved comments for an article.
export const GET = route(async (req) => {
  const ref = new URL(req.url).searchParams.get("article") ?? "";
  const article = ref ? await findArticle(ref) : null;
  if (!article) throw new ApiError(404, "Article not found");
  return ok({ items: await listApprovedComments(String(article._id)) });
});

// POST /api/comments { article, name, email?, content, website? (honeypot) }
export const POST = route(async (req) => {
  rateLimit(`comment:${clientIp(req)}`, 5, 10 * 60_000);
  const body = await readJson(req);
  if (str(body.website)) return ok({ status: "pending" }, { status: 201 }); // bot honeypot: silently accept
  const name = str(body.name, 80);
  const email = str(body.email, 120);
  const content = str(body.content, 2000);
  if (!name) throw new ApiError(400, "নাম লিখুন");
  if (content.length < 2) throw new ApiError(400, "মন্তব্য লিখুন");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) throw new ApiError(400, "সঠিক ইমেল দিন");
  const article = await findArticle(str(body.article, 200));
  if (!article) throw new ApiError(404, "Article not found");

  const settings = await getSettings();
  const status = settings.commentsRequireApproval ? "pending" : "approved";
  const doc = await CommentModel.create({ article: article._id, name, email, content, status, ip: clientIp(req) });
  if (status === "approved") invalidateContent(); // show it on the article page right away
  return ok({ id: String(doc._id), status }, { status: 201 });
});
