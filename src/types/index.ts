export interface Category {
  slug: string;
  name: string;
  color: string;
  bgColor: string;
  description: string;
  articleCount: number;
}

export interface NewsArticle {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: Category;
  author: string;
  authorAvatar: string;
  authorBio: string;
  date: string;
  image: string;
  views: number;
  isFeatured: boolean;
  isBreaking: boolean;
  tags: string[];
  readTime: number;
  metaTitle?: string;
  metaDescription?: string;
}

export interface Comment {
  id: string;
  newsId: string;
  newsTitle: string;
  name: string;
  email: string;
  content: string;
  date: string;
  isApproved: boolean;
  avatar: string;
}

export interface AdminStats {
  totalArticles: number;
  todayViews: number;
  totalComments: number;
  totalUsers: number;
  weeklyGrowth: number;
}
