import type { MetadataRoute } from "next";
import { isIndexable } from "@/lib/env";

export const dynamic = "force-dynamic";

export default function robots(): MetadataRoute.Robots {
  // UAT / staging must never be indexed: only SITE_ENV=production opens the site to crawlers.
  if (!isIndexable()) return { rules: { userAgent: "*", disallow: "/" } };

  const base = (process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000").replace(/\/$/, "");
  return {
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api/admin", "/login"] },
    sitemap: `${base}/sitemap.xml`,
  };
}
