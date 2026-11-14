// Seeds an empty database with the Bengali demo content. Safe to call repeatedly:
// it only runs when there are no categories yet (or when `force` is set).
import bcrypt from "bcryptjs";
import { CategoryModel } from "@/models/Category";
import { ArticleModel } from "@/models/Article";
import { CommentModel } from "@/models/Comment";
import { UserModel } from "@/models/User";
import { DailyStatModel, MediaModel, SettingModel, SubscriberModel } from "@/models/Misc";
import { seedArticles, seedCategories, seedComments } from "./seed-data";
import { DEFAULT_SETTINGS } from "./settings-defaults";

const DEMO_PASSWORD = process.env.SEED_ADMIN_PASSWORD || "admin123";

/**
 * The single staff account created on first run. Every demo article is bylined to this
 * person. Name and email can be overridden with SEED_ADMIN_NAME / SEED_ADMIN_EMAIL.
 */
export const SEED_ADMIN = {
  name: process.env.SEED_ADMIN_NAME || "Debesh Das",
  email: (process.env.SEED_ADMIN_EMAIL || "admin@thebengaleye.in").toLowerCase(),
  role: "admin",
  phone: "",
  bio: "সম্পাদক, দ্য বেঙ্গল আই",
  avatar: "https://api.dicebear.com/9.x/notionists/png?seed=debesh-das&size=200&backgroundColor=f3f4f6",
} as const;

const seedMedia = [
  ["champions-trophy.jpg", "https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=1600&h=900&fit=crop&q=80", "চ্যাম্পিয়ন্স ট্রফি হাতে ভারতীয় দল"],
  ["kolkata-skyline.jpg", "https://images.unsplash.com/photo-1558431382-27e303142255?w=1600&h=900&fit=crop&q=80", "কলকাতার আকাশরেখা"],
  ["durga-puja.jpg", "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1600&h=900&fit=crop&q=80", "দুর্গাপুজোর মণ্ডপ"],
  ["eden-gardens.jpg", "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=1600&h=900&fit=crop&q=80", "ইডেন গার্ডেন্স"],
  ["howrah-bridge-night.jpg", "https://images.unsplash.com/photo-1536421469767-80559bb6f5e1?w=1600&h=900&fit=crop&q=80", "রাতের হাওড়া ব্রিজ"],
  ["sundarbans-tiger.jpg", "https://images.unsplash.com/photo-1561731216-c3a4d99437d5?w=1600&h=900&fit=crop&q=80", "সুন্দরবনের বাঘ"],
  ["metro-expansion.jpg", "https://images.unsplash.com/photo-1536421469767-80559bb6f5e1?w=1600&h=900&fit=crop&q=80", "মেট্রো সম্প্রসারণ"],
  ["rabindranath-jayanti.jpg", "https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1600&h=900&fit=crop&q=80", "রবীন্দ্রজয়ন্তী"],
] as const;

const seedSubscribers = [
  "rahul.sharma@gmail.com",
  "sneha.reddy@yahoo.com",
  "bijit.deka@outlook.com",
  "preethi.kapoor@gmail.com",
  "arjun.mehta@proton.me",
  "vikram.singh@gmail.com",
  "meera.iyer@hotmail.com",
  "sourav.banerjee@gmail.com",
  "tanvi.shah@yahoo.com",
  "dipankar.baruah@gmail.com",
];

export function dayKey(d: Date): string {
  return d.toLocaleDateString("en-CA", { timeZone: "Asia/Kolkata" }); // YYYY-MM-DD
}

export async function seedIfEmpty(force = false): Promise<boolean> {
  if (!force && (await CategoryModel.estimatedDocumentCount()) > 0) return false;

  if (force) {
    await Promise.all([
      CategoryModel.deleteMany({}),
      ArticleModel.deleteMany({}),
      CommentModel.deleteMany({}),
      UserModel.deleteMany({}),
      SubscriberModel.deleteMany({}),
      MediaModel.deleteMany({}),
      SettingModel.deleteMany({}),
      DailyStatModel.deleteMany({}),
    ]);
  }
  console.log("[seed] Seeding database with Bengali demo content…");

  const cats = await CategoryModel.insertMany(seedCategories);
  const catBySlug = new Map(cats.map((c) => [c.slug, c._id]));

  const passwordHash = await bcrypt.hash(DEMO_PASSWORD, 10);
  const admin = await UserModel.create({ ...SEED_ADMIN, passwordHash });

  const articles = await ArticleModel.insertMany(
    seedArticles.map((a) => ({
      title: a.title,
      slug: a.slug,
      excerpt: a.excerpt,
      content: a.content,
      image: a.image,
      category: catBySlug.get(a.categorySlug),
      author: SEED_ADMIN.name,
      authorAvatar: SEED_ADMIN.avatar,
      authorBio: SEED_ADMIN.bio,
      createdBy: admin._id,
      tags: a.tags,
      status: "published",
      publishedAt: new Date(a.publishedAt),
      isFeatured: a.isFeatured,
      isBreaking: a.isBreaking,
      views: a.views,
      metaTitle: a.metaTitle,
      metaDescription: a.metaDescription,
      createdAt: new Date(a.publishedAt),
    })),
  );
  const articleBySlug = new Map(articles.map((a) => [a.slug, a._id]));

  await CommentModel.insertMany(
    seedComments
      .filter((c) => articleBySlug.has(c.articleSlug))
      .map((c) => ({
        article: articleBySlug.get(c.articleSlug),
        name: c.name,
        email: c.email,
        content: c.content,
        status: c.status,
        createdAt: new Date(c.createdAt),
      })),
  );

  await SubscriberModel.insertMany(
    seedSubscribers.map((email, i) => ({
      email,
      status: i === 4 || i === 8 ? "unsubscribed" : "active",
      createdAt: new Date(Date.now() - i * 86400000),
    })),
  );

  await MediaModel.insertMany(
    seedMedia.map(([name, url, alt], i) => ({
      name,
      url,
      alt,
      size: 700_000 + i * 230_000,
      width: 800,
      height: 450,
      type: "image/jpeg",
      uploadedBy: SEED_ADMIN.name,
      createdAt: new Date(Date.now() - i * 86400000),
    })),
  );

  await SettingModel.create({ key: "site", value: { ...DEFAULT_SETTINGS } as Record<string, unknown> });

  // 14 days of plausible historic traffic so the analytics charts are not empty.
  const stats = Array.from({ length: 14 }, (_, i) => {
    const d = new Date(Date.now() - (13 - i) * 86400000);
    const views = 6000 + ((i * 7919) % 5000) + (d.getDay() === 0 || d.getDay() === 6 ? 2500 : 0);
    return {
      day: dayKey(d),
      views,
      sources: {
        direct: Math.round(views * 0.35),
        search: Math.round(views * 0.28),
        social: Math.round(views * 0.22),
        referral: Math.round(views * 0.1),
        email: Math.round(views * 0.05),
      },
    };
  });
  await DailyStatModel.insertMany(stats);

  console.log(`[seed] Done: ${cats.length} categories, ${articles.length} articles, 1 admin (${SEED_ADMIN.email}).`);
  return true;
}
