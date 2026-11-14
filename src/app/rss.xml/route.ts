import { listPublicArticles } from "@/lib/services/articles";
import { getSettings } from "@/lib/services/site";

export const dynamic = "force-dynamic";

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

// GET /rss.xml — RSS 2.0 feed of the latest 30 articles.
export async function GET() {
  const [settings, { items }] = await Promise.all([getSettings(), listPublicArticles({ limit: 30 })]);
  const base = settings.siteUrl.replace(/\/$/, "");
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
<title>${esc(settings.siteName)}</title>
<link>${base}</link>
<description>${esc(settings.siteDescription)}</description>
<language>bn</language>
<atom:link href="${base}/rss.xml" rel="self" type="application/rss+xml"/>
${items
  .map(
    (a) => `<item>
<title>${esc(a.title)}</title>
<link>${base}/news/${encodeURIComponent(a.slug)}</link>
<guid isPermaLink="false">${a.id}</guid>
<pubDate>${new Date(a.date).toUTCString()}</pubDate>
<category>${esc(a.category.name)}</category>
<description>${esc(a.excerpt)}</description>
</item>`,
  )
  .join("\n")}
</channel>
</rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
