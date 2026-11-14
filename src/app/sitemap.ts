import type { MetadataRoute } from "next";
import { listPublicArticles } from "@/lib/services/articles";
import { getSettings, listCategories } from "@/lib/services/site";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [settings, categories, articles] = await Promise.all([
    getSettings(),
    listCategories(true),
    listPublicArticles({ limit: 100 }),
  ]);
  const base = settings.siteUrl.replace(/\/$/, "");
  return [
    { url: base, lastModified: new Date(), changeFrequency: "hourly", priority: 1 },
    ...categories.map((c) => ({ url: `${base}/category/${c.slug}`, changeFrequency: "hourly" as const, priority: 0.7 })),
    ...articles.items.map((a) => ({
      url: `${base}/news/${encodeURIComponent(a.slug)}`,
      lastModified: new Date(a.updatedAt),
      changeFrequency: "daily" as const,
      priority: 0.8,
    })),
  ];
}
