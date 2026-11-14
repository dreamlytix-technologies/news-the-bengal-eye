import { ApiError, ok, route } from "@/lib/api";
import { getPublicArticleBySlug, getRelatedArticles } from "@/lib/services/articles";
import { listApprovedComments } from "@/lib/services/site";

// GET /api/articles/:slug — article + related articles + approved comments
export const GET = route<{ params: Promise<{ slug: string }> }>(async (_req, { params }) => {
  const { slug } = await params;
  const article = await getPublicArticleBySlug(slug);
  if (!article) throw new ApiError(404, "Article not found");
  const [related, comments] = await Promise.all([getRelatedArticles(article, 5), listApprovedComments(article.id)]);
  return ok({ article, related, comments });
});
