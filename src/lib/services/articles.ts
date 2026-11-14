import "server-only";
import { cache } from "react";
import sanitizeHtml from "sanitize-html";
import { ArticleModel, type ArticleDoc } from "@/models/Article";
import { CategoryModel } from "@/models/Category";
import { connectDB } from "../db";
import { cachedQuery } from "../cache";
import { ApiError, escapeRegex } from "../api";
import { slugify } from "../format";
import { toArticle } from "./serializers";
import type { ArticleStatus, NewsArticle, Paginated, SessionUser } from "@/types";

/** Articles visible to the public: published, or scheduled whose time has come. */
export function publicFilter(extra: Record<string, unknown> = {}): Record<string, unknown> {
  return { status: { $in: ["published", "scheduled"] }, publishedAt: { $lte: new Date() }, ...extra };
}

const SORTS = {
  latest: { publishedAt: -1, _id: -1 },
  oldest: { publishedAt: 1, _id: 1 },
  popular: { views: -1, publishedAt: -1 },
} as const;
export type ArticleSort = keyof typeof SORTS;

async function categoryIdForSlug(slug: string) {
  const cat = await CategoryModel.findOne({ slug }).select("_id").lean();
  return cat?._id ?? null;
}

export interface PublicQuery {
  category?: string;
  q?: string;
  tag?: string;
  featured?: boolean;
  breaking?: boolean;
  sort?: ArticleSort;
  page?: number;
  limit?: number;
  excludeIds?: string[];
}

function searchClause(q: string) {
  const rx = new RegExp(escapeRegex(q.trim()), "i");
  return { $or: [{ title: rx }, { excerpt: rx }, { tags: rx }, { author: rx }, { content: rx }] };
}

async function queryPublicArticles(opts: PublicQuery): Promise<Paginated<NewsArticle>> {
  await connectDB();
  const page = Math.max(1, opts.page ?? 1);
  const limit = Math.min(100, Math.max(1, opts.limit ?? 12));
  const extra: Record<string, unknown> = {};
  if (opts.category) {
    const id = await categoryIdForSlug(opts.category);
    if (!id) return { items: [], total: 0, page, limit, totalPages: 0 };
    extra.category = id;
  }
  if (opts.featured) extra.isFeatured = true;
  if (opts.breaking) extra.isBreaking = true;
  if (opts.tag) extra.tags = opts.tag;
  if (opts.excludeIds?.length) extra._id = { $nin: opts.excludeIds };
  const filter = { ...publicFilter(extra), ...(opts.q ? searchClause(opts.q) : {}) };

  const [docs, total] = await Promise.all([
    ArticleModel.find(filter)
      .sort(SORTS[opts.sort ?? "latest"])
      .skip((page - 1) * limit)
      .limit(limit)
      .populate("category")
      .lean(),
    ArticleModel.countDocuments(filter),
  ]);
  return { items: docs.map((d) => toArticle(d as never)), total, page, limit, totalPages: Math.ceil(total / limit) };
}

const cachedPublicArticles = cachedQuery(queryPublicArticles, "public-articles");

/** Published articles (cached; see lib/cache.ts). */
export function listPublicArticles(opts: PublicQuery = {}): Promise<Paginated<NewsArticle>> {
  return cachedPublicArticles(opts);
}

const cachedArticleBySlug = cachedQuery(async (slug: string): Promise<NewsArticle | null> => {
  await connectDB();
  const doc = await ArticleModel.findOne(publicFilter({ slug })).populate("category").lean();
  return doc ? toArticle(doc as never) : null;
}, "article-by-slug");

/** Cached across requests, and memoised per request so metadata + page share one lookup. */
export const getPublicArticleBySlug = cache((slug: string) => cachedArticleBySlug(decodeURIComponent(slug)));

export async function getRelatedArticles(article: NewsArticle, count = 5): Promise<NewsArticle[]> {
  const same = await listPublicArticles({ category: article.category.slug, limit: count, excludeIds: [article.id] });
  if (same.items.length >= count) return same.items;
  const others = await listPublicArticles({
    limit: count - same.items.length,
    excludeIds: [article.id, ...same.items.map((a) => a.id)],
  });
  return [...same.items, ...others.items];
}

/** Categories → latest N articles each, for the homepage blocks. */
export async function getHomepageData() {
  await connectDB();
  const [latest, featured, trending, breaking] = await Promise.all([
    listPublicArticles({ limit: 12 }),
    listPublicArticles({ featured: true, limit: 3 }),
    listPublicArticles({ sort: "popular", limit: 5 }),
    listPublicArticles({ breaking: true, limit: 10 }),
  ]);
  return { latest: latest.items, featured: featured.items, trending: trending.items, breaking: breaking.items };
}

/* ───────────────────────── Admin ───────────────────────── */

export interface AdminQuery {
  q?: string;
  category?: string;
  status?: string; // draft | published | scheduled | breaking | featured
  author?: string;
  page: number;
  limit: number;
  mine?: string; // user id: restrict to own articles
}

export async function listAdminArticles(opts: AdminQuery): Promise<Paginated<NewsArticle> & { authors: string[] }> {
  const filter: Record<string, unknown> = {};
  if (opts.q) {
    const rx = new RegExp(escapeRegex(opts.q), "i");
    filter.$or = [{ title: rx }, { author: rx }, { slug: rx }];
  }
  if (opts.category) {
    filter.category = (await categoryIdForSlug(opts.category)) ?? null;
  }
  if (opts.status === "breaking") filter.isBreaking = true;
  else if (opts.status === "featured") filter.isFeatured = true;
  else if (opts.status) filter.status = opts.status;
  if (opts.author) filter.author = opts.author;
  if (opts.mine) filter.createdBy = opts.mine;

  const [docs, total, authors] = await Promise.all([
    ArticleModel.find(filter)
      .sort({ updatedAt: -1 })
      .skip((opts.page - 1) * opts.limit)
      .limit(opts.limit)
      .populate("category")
      .lean(),
    ArticleModel.countDocuments(filter),
    ArticleModel.distinct("author"),
  ]);
  return {
    items: docs.map((d) => toArticle(d as never)),
    total,
    page: opts.page,
    limit: opts.limit,
    totalPages: Math.max(1, Math.ceil(total / opts.limit)),
    authors: (authors as string[]).filter(Boolean).sort(),
  };
}

export async function getAdminArticle(id: string): Promise<NewsArticle | null> {
  const doc = await ArticleModel.findById(id).populate("category").lean();
  return doc ? toArticle(doc as never) : null;
}

const SANITIZE: sanitizeHtml.IOptions = {
  allowedTags: [
    ...sanitizeHtml.defaults.allowedTags,
    "img",
    "h2",
    "h3",
    "h4",
    "mark",
    "span",
    "u",
    "s",
    "figure",
    "figcaption",
    "iframe",
  ],
  allowedAttributes: {
    a: ["href", "name", "target", "rel"],
    img: ["src", "alt", "title", "width", "height", "class"],
    iframe: ["src", "width", "height", "allowfullscreen", "frameborder"],
    "*": ["style", "class"],
  },
  allowedStyles: {
    "*": { "text-align": [/^(left|right|center|justify)$/], color: [/^#[0-9a-f]{3,8}$/i, /^rgb\(/] },
  },
  allowedIframeHostnames: ["www.youtube.com", "www.youtube-nocookie.com", "player.vimeo.com"],
};

export function sanitizeContent(html: string): string {
  return sanitizeHtml(html, SANITIZE);
}

export interface ArticleInput {
  title?: unknown;
  slug?: unknown;
  excerpt?: unknown;
  content?: unknown;
  image?: unknown;
  category?: unknown; // slug or id
  author?: unknown;
  authorAvatar?: unknown;
  authorBio?: unknown;
  tags?: unknown;
  status?: unknown;
  scheduledAt?: unknown;
  isFeatured?: unknown;
  isBreaking?: unknown;
  metaTitle?: unknown;
  metaDescription?: unknown;
}

const s = (v: unknown, max = 100000) => (typeof v === "string" ? v.trim().slice(0, max) : undefined);

async function uniqueSlug(base: string, excludeId?: string): Promise<string> {
  let slug = base;
  for (let i = 2; ; i++) {
    const clash = await ArticleModel.exists({ slug, ...(excludeId ? { _id: { $ne: excludeId } } : {}) });
    if (!clash) return slug;
    slug = `${base}-${i}`;
  }
}

/** Validates and normalises an article payload into model fields. */
async function buildArticleFields(input: ArticleInput, user: SessionUser, existing?: ArticleDoc) {
  const fields: Partial<ArticleDoc> & Record<string, unknown> = {};
  const title = s(input.title, 300);
  if (title !== undefined) fields.title = title;
  if (!existing && !title) throw new ApiError(400, "Title is required");
  if (title === "") throw new ApiError(400, "Title cannot be empty");

  if (input.slug !== undefined || !existing) {
    const raw = s(input.slug, 120) || title || existing?.title || "";
    fields.slug = await uniqueSlug(slugify(raw), existing ? String(existing._id) : undefined);
  }
  for (const k of ["excerpt", "image", "author", "authorAvatar", "authorBio", "metaTitle", "metaDescription"] as const) {
    const v = s(input[k], k === "excerpt" ? 500 : 1000);
    if (v !== undefined) fields[k] = v;
  }
  if (typeof input.content === "string") fields.content = sanitizeContent(input.content);

  if (input.category !== undefined || !existing) {
    const ref = s(input.category, 100);
    if (!ref) throw new ApiError(400, "Category is required");
    const cat = await CategoryModel.findOne(/^[a-f0-9]{24}$/.test(ref) ? { _id: ref } : { slug: ref }).lean();
    if (!cat) throw new ApiError(400, "Unknown category");
    fields.category = cat._id;
  }
  if (input.tags !== undefined) {
    const list = Array.isArray(input.tags) ? input.tags : String(input.tags).split(",");
    fields.tags = [...new Set(list.map((t) => String(t).trim()).filter(Boolean))].slice(0, 20);
  }
  if (input.isFeatured !== undefined) fields.isFeatured = input.isFeatured === true;
  if (input.isBreaking !== undefined) fields.isBreaking = input.isBreaking === true;

  // Status / scheduling. Authors may only save drafts; publishing needs editor+.
  if (input.status !== undefined || !existing) {
    const status = (s(input.status, 20) || "draft") as ArticleStatus;
    if (!["draft", "published", "scheduled"].includes(status)) throw new ApiError(400, "Invalid status");
    if (status !== "draft" && !["admin", "editor"].includes(user.role)) {
      throw new ApiError(403, "Only editors and admins can publish or schedule articles");
    }
    fields.status = status;
    if (status === "scheduled") {
      const when = input.scheduledAt ? new Date(String(input.scheduledAt)) : null;
      if (!when || Number.isNaN(when.getTime())) throw new ApiError(400, "A valid schedule date is required");
      fields.scheduledAt = when;
      fields.publishedAt = when;
    } else if (status === "published") {
      fields.scheduledAt = null;
      fields.publishedAt = existing?.status === "published" && existing.publishedAt ? existing.publishedAt : new Date();
    } else {
      fields.scheduledAt = null;
      fields.publishedAt = null;
    }
  }
  if (!existing) {
    if (!fields.author) fields.author = user.name;
    if (!fields.authorAvatar) fields.authorAvatar = user.avatar;
    if (!fields.metaTitle) fields.metaTitle = String(fields.title).slice(0, 70);
    if (!fields.metaDescription) fields.metaDescription = String(fields.excerpt ?? "").slice(0, 160);
    fields.createdBy = user.id as never;
  }
  return fields;
}

function assertCanEdit(doc: ArticleDoc, user: SessionUser) {
  if (user.role === "author" && String(doc.createdBy) !== user.id) {
    throw new ApiError(403, "Authors can only edit their own articles");
  }
  if (user.role === "author" && doc.status !== "draft") {
    throw new ApiError(403, "Published articles can only be changed by editors");
  }
}

export async function createArticle(input: ArticleInput, user: SessionUser): Promise<NewsArticle> {
  const fields = await buildArticleFields(input, user);
  const doc = await ArticleModel.create(fields);
  return (await getAdminArticle(String(doc._id)))!;
}

export async function updateArticle(id: string, input: ArticleInput, user: SessionUser): Promise<NewsArticle> {
  const doc = await ArticleModel.findById(id).lean();
  if (!doc) throw new ApiError(404, "Article not found");
  assertCanEdit(doc, user);
  const fields = await buildArticleFields(input, user, doc);
  await ArticleModel.updateOne({ _id: id }, { $set: fields });
  return (await getAdminArticle(id))!;
}

export async function deleteArticles(ids: string[], user: SessionUser): Promise<number> {
  const docs = await ArticleModel.find({ _id: { $in: ids } }).lean();
  docs.forEach((d) => assertCanEdit(d, user));
  const { CommentModel } = await import("@/models/Comment");
  await CommentModel.deleteMany({ article: { $in: docs.map((d) => d._id) } });
  const res = await ArticleModel.deleteMany({ _id: { $in: docs.map((d) => d._id) } });
  return res.deletedCount ?? 0;
}
