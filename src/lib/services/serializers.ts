// Convert Mongoose (lean) documents into the plain DTOs declared in src/types.
import type { Types } from "mongoose";
import type { AdminUser, Category, CategorySummary, Comment, MediaItem, NewsArticle, Subscriber } from "@/types";
import type { CategoryDoc } from "@/models/Category";
import type { ArticleDoc } from "@/models/Article";
import type { CommentDoc } from "@/models/Comment";
import type { UserDoc } from "@/models/User";
import type { MediaDoc, SubscriberDoc } from "@/models/Misc";
import { fallbackAvatar, readingTime } from "../format";

const iso = (d: Date | string | null | undefined) => (d ? new Date(d).toISOString() : "");

const UNCATEGORISED: CategorySummary = { id: "", slug: "uncategorised", name: "অন্যান্য", color: "#6B7280", bgColor: "#F3F4F6" };

export function toCategory(c: CategoryDoc, articleCount = 0): Category {
  return {
    id: String(c._id),
    slug: c.slug,
    name: c.name,
    color: c.color,
    bgColor: c.bgColor,
    description: c.description ?? "",
    order: c.order ?? 0,
    articleCount,
  };
}

export function toCategorySummary(c: CategoryDoc | Types.ObjectId | null | undefined): CategorySummary {
  if (!c || !("slug" in c)) return UNCATEGORISED;
  return { id: String(c._id), slug: c.slug, name: c.name, color: c.color, bgColor: c.bgColor };
}

type PopulatedArticle = Omit<ArticleDoc, "category"> & { category: CategoryDoc | Types.ObjectId | null };

export function toArticle(a: PopulatedArticle): NewsArticle {
  return {
    id: String(a._id),
    slug: a.slug,
    title: a.title,
    excerpt: a.excerpt ?? "",
    content: a.content ?? "",
    category: toCategorySummary(a.category),
    author: a.author ?? "",
    authorAvatar: a.authorAvatar || fallbackAvatar(a.author),
    authorBio: a.authorBio ?? "",
    date: iso(a.publishedAt ?? a.scheduledAt ?? a.createdAt),
    image: a.image || "https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1600&h=900&fit=crop&q=80",
    views: a.views ?? 0,
    isFeatured: !!a.isFeatured,
    isBreaking: !!a.isBreaking,
    tags: a.tags ?? [],
    readTime: readingTime(a.content ?? ""),
    metaTitle: a.metaTitle ?? "",
    metaDescription: a.metaDescription ?? "",
    status: a.status,
    scheduledAt: a.scheduledAt ? iso(a.scheduledAt) : null,
    createdAt: iso(a.createdAt),
    updatedAt: iso(a.updatedAt),
  };
}

type PopulatedComment = Omit<CommentDoc, "article"> & {
  article: { _id: Types.ObjectId; title: string; slug: string } | Types.ObjectId | null;
};

export function toComment(c: PopulatedComment, includePrivate = true): Comment {
  const art = c.article && "slug" in c.article ? c.article : null;
  return {
    id: String(c._id),
    articleId: art ? String(art._id) : String(c.article ?? ""),
    articleTitle: art?.title ?? "",
    articleSlug: art?.slug ?? "",
    name: c.name,
    email: includePrivate ? c.email ?? "" : "",
    content: c.content,
    date: iso(c.createdAt),
    status: c.status,
    avatar: fallbackAvatar(c.email || c.name),
    reply: c.reply ?? "",
    repliedBy: c.repliedBy ?? "",
  };
}

export function toUser(u: UserDoc, articles = 0): AdminUser {
  return {
    id: String(u._id),
    name: u.name,
    email: u.email,
    role: u.role,
    avatar: u.avatar || fallbackAvatar(u.email),
    phone: u.phone ?? "",
    bio: u.bio ?? "",
    status: u.status,
    joinDate: iso(u.createdAt),
    lastLogin: u.lastLogin ? iso(u.lastLogin) : null,
    articles,
  };
}

export function toSubscriber(s: SubscriberDoc): Subscriber {
  return { id: String(s._id), email: s.email, status: s.status, subscribedAt: iso(s.createdAt) };
}

export function toMedia(m: MediaDoc): MediaItem {
  return {
    id: String(m._id),
    name: m.name,
    url: m.url,
    size: m.size ?? 0,
    width: m.width ?? 0,
    height: m.height ?? 0,
    type: m.type ?? "",
    alt: m.alt ?? "",
    uploadedBy: m.uploadedBy ?? "",
    uploadedAt: iso(m.createdAt),
  };
}
