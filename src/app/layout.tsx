import type { Metadata } from "next";
import { Noto_Serif_Bengali, Hind_Siliguri } from "next/font/google";
import { getSettings } from "@/lib/services/site";
import { isIndexable } from "@/lib/env";
import "./globals.css";

// Bengali-first typefaces. The CSS variable names are kept from the original design
// (--font-playfair = headline serif, --font-dm = UI sans) so existing styles keep working.
const serif = Noto_Serif_Bengali({
  subsets: ["bengali", "latin"],
  variable: "--font-playfair",
  display: "swap",
  // Variable font: one file covers every weight used (500–900) instead of six static files.
});

const sans = Hind_Siliguri({
  subsets: ["bengali", "latin"],
  variable: "--font-dm",
  display: "swap",
  // Only the weights the UI uses (normal, medium, semibold, bold).
  weight: ["400", "500", "600", "700"],
});

export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  const s = await getSettings();
  return {
    metadataBase: new URL(s.siteUrl || "http://localhost:3000"),
    title: { default: s.defaultMetaTitle || s.siteName, template: `%s | ${s.siteName}` },
    description: s.defaultMetaDescription || s.siteDescription,
    keywords: ["বাংলা খবর", "দ্য বেঙ্গল আই", "ব্রেকিং নিউজ", "কলকাতা", "পশ্চিমবঙ্গ", "খেলা", "রাজনীতি"],
    icons: s.faviconUrl ? { icon: s.faviconUrl } : undefined,
    openGraph: {
      type: "website",
      locale: "bn_IN",
      siteName: s.siteName,
      title: s.defaultMetaTitle || s.siteName,
      description: s.defaultMetaDescription || s.siteDescription,
    },
    alternates: { types: { "application/rss+xml": "/rss.xml" } },
    // UAT/staging pages carry noindex; only SITE_ENV=production is indexable.
    robots: isIndexable() ? undefined : { index: false, follow: false },
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="bn" className={`${serif.variable} ${sans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F9F8F6]">{children}</body>
    </html>
  );
}
