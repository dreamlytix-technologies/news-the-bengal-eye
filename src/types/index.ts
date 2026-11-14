// Shared DTO types — these are the plain, JSON-serialisable shapes returned by
// the service layer (src/lib/services) and the REST API (src/app/api).

export interface Category {
  id: string;
  slug: string;
  name: string;
  color: string;
  bgColor: string;
  description: string;
  order: number;
  articleCount: number;
}

export type CategorySummary = Pick<Category, "id" | "slug" | "name" | "color" | "bgColor">;

export type ArticleStatus = "draft" | "published" | "scheduled";

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: CategorySummary;
  author: string;
  authorAvatar: string;
  authorBio: string;
  /** Publish date (ISO). Falls back to createdAt for drafts. */
  date: string;
  image: string;
  views: number;
  isFeatured: boolean;
  isBreaking: boolean;
  tags: string[];
  readTime: number;
  metaTitle: string;
  metaDescription: string;
  status: ArticleStatus;
  scheduledAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export type CommentStatus = "pending" | "approved" | "spam";

export interface Comment {
  id: string;
  articleId: string;
  articleTitle: string;
  articleSlug: string;
  name: string;
  email: string;
  content: string;
  date: string;
  status: CommentStatus;
  avatar: string;
  reply: string;
  repliedBy: string;
}

export type UserRole = "admin" | "editor" | "author" | "moderator";

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
  phone: string;
  bio: string;
  status: "active" | "inactive";
  joinDate: string;
  lastLogin: string | null;
  articles: number;
}

export interface Subscriber {
  id: string;
  email: string;
  subscribedAt: string;
  status: "active" | "unsubscribed";
}

export interface MediaItem {
  id: string;
  name: string;
  url: string;
  size: number;
  width: number;
  height: number;
  type: string;
  alt: string;
  uploadedBy: string;
  uploadedAt: string;
}

export interface SiteSettings {
  siteName: string;
  tagline: string;
  siteDescription: string;
  siteUrl: string;
  language: string;
  primaryColor: string;
  logoUrl: string;
  faviconUrl: string;
  defaultMetaTitle: string;
  defaultMetaDescription: string;
  googleAnalyticsId: string;
  facebookUrl: string;
  twitterUrl: string;
  instagramUrl: string;
  youtubeUrl: string;
  adminEmail: string;
  emailOnComment: boolean;
  emailOnSubscriber: boolean;
  weeklyDigest: boolean;
  commentsRequireApproval: boolean;
}

export interface SessionUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface Paginated<T> {
  items: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface DashboardStats {
  totalArticles: number;
  publishedArticles: number;
  draftArticles: number;
  totalViews: number;
  todayViews: number;
  pendingComments: number;
  totalComments: number;
  totalCategories: number;
  activeSubscribers: number;
  totalUsers: number;
}
