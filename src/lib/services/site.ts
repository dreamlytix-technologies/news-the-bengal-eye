import "server-only";
import { cache } from "react";
import { CategoryModel } from "@/models/Category";
import { ArticleModel } from "@/models/Article";
import { CommentModel } from "@/models/Comment";
import { UserModel } from "@/models/User";
import { DailyStatModel, SettingModel, SubscriberModel, type TrafficSource } from "@/models/Misc";
import { connectDB } from "../db";
import { cachedQuery } from "../cache";
import { DEFAULT_SETTINGS } from "../settings-defaults";
import { dayKey } from "../seed";
import { publicFilter } from "./articles";
import { toCategory, toComment } from "./serializers";
import type { Category, Comment, DashboardStats, SiteSettings } from "@/types";

/* ── Categories ─────────────────────────────────────────── */

async function queryCategories(publicOnly: boolean): Promise<Category[]> {
  await connectDB();
  const [cats, counts] = await Promise.all([
    CategoryModel.find().sort({ order: 1, name: 1 }).lean(),
    ArticleModel.aggregate<{ _id: unknown; n: number }>([
      { $match: publicOnly ? publicFilter() : {} },
      { $group: { _id: "$category", n: { $sum: 1 } } },
    ]),
  ]);
  const byId = new Map(counts.map((c) => [String(c._id), c.n]));
  return cats.map((c) => toCategory(c, byId.get(String(c._id)) ?? 0));
}

const cachedCategories = cachedQuery(queryCategories, "categories");

/** Categories with article counts (public counts by default). Cached; see lib/cache.ts. */
export function listCategories(publicOnly = true): Promise<Category[]> {
  return cachedCategories(publicOnly);
}

/** Request-memoised so layout + page share one lookup. */
export const getCategories = cache(() => listCategories(true));

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  const cats = await getCategories();
  return cats.find((c) => c.slug === decodeURIComponent(slug)) ?? null;
}

/* ── Comments ───────────────────────────────────────────── */

const cachedApprovedComments = cachedQuery(async (articleId: string): Promise<Comment[]> => {
  await connectDB();
  const docs = await CommentModel.find({ article: articleId, status: "approved" }).sort({ createdAt: -1 }).lean();
  return docs.map((d) => toComment(d as never, false));
}, "approved-comments");

export function listApprovedComments(articleId: string): Promise<Comment[]> {
  return cachedApprovedComments(articleId);
}

/* ── Settings ───────────────────────────────────────────── */

/** Uncached read — used when saving so we never merge onto stale data. */
async function loadSettings(): Promise<SiteSettings> {
  await connectDB();
  const doc = await SettingModel.findOne({ key: "site" }).lean();
  return { ...DEFAULT_SETTINGS, ...((doc?.value as Partial<SiteSettings>) ?? {}) };
}
const cachedSettings = cachedQuery(loadSettings, "settings");

/** Site settings (cached). A database failure falls back to defaults without being cached. */
export const getSettings = cache(async (): Promise<SiteSettings> => {
  try {
    return await cachedSettings();
  } catch (err) {
    console.error("[settings] falling back to defaults", err);
    return DEFAULT_SETTINGS;
  }
});

export async function saveSettings(input: Partial<SiteSettings>): Promise<SiteSettings> {
  const current = await loadSettings();
  const next: SiteSettings = { ...current };
  for (const key of Object.keys(DEFAULT_SETTINGS) as (keyof SiteSettings)[]) {
    if (!(key in input)) continue;
    const def = DEFAULT_SETTINGS[key];
    const v = input[key];
    if (typeof def === "boolean") (next as unknown as Record<string, unknown>)[key] = v === true;
    else if (typeof v === "string") (next as unknown as Record<string, unknown>)[key] = v.trim().slice(0, 2000);
  }
  if (!/^#[0-9a-f]{6}$/i.test(next.primaryColor)) next.primaryColor = DEFAULT_SETTINGS.primaryColor;
  await SettingModel.updateOne({ key: "site" }, { $set: { value: next } }, { upsert: true });
  return next;
}

/* ── Traffic / stats ────────────────────────────────────── */

export function classifyReferrer(referrer: string, siteHost: string): TrafficSource {
  if (!referrer) return "direct";
  let host = "";
  try {
    host = new URL(referrer).hostname;
  } catch {
    return "direct";
  }
  if (host === siteHost) return "direct";
  if (/google\.|bing\.|duckduckgo\.|yahoo\./.test(host)) return "search";
  if (/facebook\.|fb\.|t\.co$|twitter\.|x\.com|instagram\.|whatsapp\.|linkedin\.|youtube\.|telegram\./.test(host)) return "social";
  if (/mail\./.test(host)) return "email";
  return "referral";
}

export async function recordView(slug: string, source: TrafficSource): Promise<number | null> {
  await connectDB();
  const doc = await ArticleModel.findOneAndUpdate(publicFilter({ slug }), { $inc: { views: 1 } }, { new: true })
    .select("views")
    .lean();
  if (!doc) return null;
  await DailyStatModel.updateOne(
    { day: dayKey(new Date()) },
    { $inc: { views: 1, [`sources.${source}`]: 1 } },
    { upsert: true },
  );
  return doc.views;
}

export async function getDashboardStats(): Promise<DashboardStats> {
  await connectDB();
  const [totalArticles, publishedArticles, draftArticles, views, today, pending, totalComments, cats, subs, users] =
    await Promise.all([
      ArticleModel.countDocuments(),
      ArticleModel.countDocuments(publicFilter()),
      ArticleModel.countDocuments({ status: "draft" }),
      ArticleModel.aggregate<{ v: number }>([{ $group: { _id: null, v: { $sum: "$views" } } }]),
      DailyStatModel.findOne({ day: dayKey(new Date()) }).lean(),
      CommentModel.countDocuments({ status: "pending" }),
      CommentModel.countDocuments(),
      CategoryModel.countDocuments(),
      SubscriberModel.countDocuments({ status: "active" }),
      UserModel.countDocuments(),
    ]);
  return {
    totalArticles,
    publishedArticles,
    draftArticles,
    totalViews: views[0]?.v ?? 0,
    todayViews: today?.views ?? 0,
    pendingComments: pending,
    totalComments,
    totalCategories: cats,
    activeSubscribers: subs,
    totalUsers: users,
  };
}

export async function getAnalytics(days = 7) {
  await connectDB();
  const keys = Array.from({ length: days }, (_, i) => dayKey(new Date(Date.now() - (days - 1 - i) * 86400000)));
  const prevKeys = Array.from({ length: days }, (_, i) =>
    dayKey(new Date(Date.now() - (2 * days - 1 - i) * 86400000)),
  );
  const [stats, prevStats, top, byCategory, totalViews, commentCount] = await Promise.all([
    DailyStatModel.find({ day: { $in: keys } }).lean(),
    DailyStatModel.find({ day: { $in: prevKeys } }).lean(),
    ArticleModel.find(publicFilter()).sort({ views: -1 }).limit(10).populate("category").lean(),
    ArticleModel.aggregate<{ _id: unknown; views: number; articles: number }>([
      { $match: publicFilter() },
      { $group: { _id: "$category", views: { $sum: "$views" }, articles: { $sum: 1 } } },
      { $sort: { views: -1 } },
    ]),
    ArticleModel.aggregate<{ v: number }>([{ $group: { _id: null, v: { $sum: "$views" } } }]),
    CommentModel.countDocuments({ status: "approved" }),
  ]);
  const byDay = new Map(stats.map((s) => [s.day, s]));
  const daily = keys.map((day) => ({ day, views: byDay.get(day)?.views ?? 0 }));
  const sources: Record<TrafficSource, number> = { direct: 0, search: 0, social: 0, referral: 0, email: 0 };
  for (const s of stats) for (const k of Object.keys(sources) as TrafficSource[]) sources[k] += s.sources?.[k] ?? 0;
  const periodViews = daily.reduce((a, d) => a + d.views, 0);
  const prevViews = prevStats.reduce((a, d) => a + d.views, 0);

  const cats = await CategoryModel.find().lean();
  const catById = new Map(cats.map((c) => [String(c._id), c]));
  return {
    periodViews,
    previousPeriodViews: prevViews,
    totalViews: totalViews[0]?.v ?? 0,
    approvedComments: commentCount,
    daily,
    sources,
    topArticles: top.map((a) => ({
      id: String(a._id),
      title: a.title,
      slug: a.slug,
      views: a.views,
      category: (a.category as unknown as { name?: string })?.name ?? "",
      readTime: Math.max(1, Math.round((a.content ?? "").replace(/<[^>]+>/g, " ").split(/\s+/).length / 180)),
    })),
    categories: byCategory.map((c) => {
      const cat = catById.get(String(c._id));
      return { name: cat?.name ?? "—", color: cat?.color ?? "#999", views: c.views, articles: c.articles };
    }),
  };
}
