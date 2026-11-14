import type { SiteSettings } from "@/types";

export const DEFAULT_SETTINGS: SiteSettings = {
  siteName: "দ্য বেঙ্গল আই",
  tagline: "আমার আপনার কথা",
  siteDescription:
    "বাংলার মাটির খবর — খেলা, রাজনীতি, প্রযুক্তি, সোশ্যাল মিডিয়া এবং বাংলা ও ভারতের প্রতিটি প্রান্তের স্থানীয় খবর।",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
  language: "bn",
  primaryColor: "#C41E3A",
  logoUrl: "",
  faviconUrl: "",
  defaultMetaTitle: "দ্য বেঙ্গল আই — আমার আপনার কথা",
  defaultMetaDescription: "বাংলার নির্ভরযোগ্য সংবাদমাধ্যম। সর্বশেষ খবর, ব্রেকিং নিউজ ও বিশ্লেষণ।",
  googleAnalyticsId: "",
  facebookUrl: "https://facebook.com/",
  twitterUrl: "https://x.com/",
  instagramUrl: "https://instagram.com/",
  youtubeUrl: "https://youtube.com/",
  adminEmail: "admin@thebengaleye.in",
  emailOnComment: true,
  emailOnSubscriber: true,
  weeklyDigest: false,
  commentsRequireApproval: true,
};
