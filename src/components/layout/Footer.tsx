import Link from "next/link";
import type { Category, SiteSettings } from "@/types";
import { toBnDigits } from "@/lib/format";
import NewsletterForm from "./NewsletterForm";
import { SocialIcon } from "./SocialIcons";

export default function Footer({ settings, categories }: { settings: SiteSettings; categories: Category[] }) {
  const socials = [
    { key: "facebook", url: settings.facebookUrl },
    { key: "twitter", url: settings.twitterUrl },
    { key: "instagram", url: settings.instagramUrl },
    { key: "youtube", url: settings.youtubeUrl },
  ].filter((s) => s.url);

  return (
    <footer className="bg-[#0D1117] text-gray-300">
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="text-center lg:text-left">
            <Link href="/" className="inline-block">
              <span className="text-2xl font-black text-white tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
                {settings.siteName}
              </span>
              <div className="text-[12px] text-gray-500 tracking-wider mt-0.5">{settings.tagline}</div>
            </Link>
            <p className="text-sm text-gray-400 mt-3 leading-relaxed">{settings.siteDescription}</p>
            <div className="flex items-center justify-center lg:justify-start gap-3 mt-4">
              {socials.map((s) => (
                <a
                  key={s.key}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:bg-[#C41E3A] hover:text-white transition-colors"
                  aria-label={s.key}
                >
                  <SocialIcon name={s.key} className="w-3.5 h-3.5" />
                </a>
              ))}
            </div>
          </div>

          <div className="text-center lg:text-left">
            <p className="text-sm font-semibold text-white mb-3">বিভাগ</p>
            <ul className="grid grid-cols-2 gap-2 text-sm">
              {categories.map((c) => (
                <li key={c.slug}>
                  <Link href={`/category/${c.slug}`} className="text-gray-400 hover:text-white transition-colors">
                    {c.name}
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/search" className="text-gray-400 hover:text-white transition-colors">
                  সব খবর
                </Link>
              </li>
            </ul>
          </div>

          <div className="flex flex-col items-center lg:items-end gap-2">
            <div className="text-center lg:text-right">
              <p className="text-sm font-semibold text-white">প্রতিদিনের সেরা খবর ইমেলে</p>
              <p className="text-xs text-gray-500">প্রতি সকালে গুরুত্বপূর্ণ খবর পৌঁছে যাবে আপনার ইনবক্সে</p>
            </div>
            <NewsletterForm />
          </div>
        </div>
      </div>

      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[12px] text-gray-500">
            © {toBnDigits(new Date().getFullYear())} {settings.siteName}। সর্বস্বত্ব সংরক্ষিত।
          </p>
          <div className="flex items-center gap-4">
            <Link href="/about" className="text-[12px] text-gray-500 hover:text-white transition-colors">
              আমাদের কথা
            </Link>
            <Link href="/privacy" className="text-[12px] text-gray-500 hover:text-white transition-colors">
              গোপনীয়তা নীতি
            </Link>
            <Link href="/terms" className="text-[12px] text-gray-500 hover:text-white transition-colors">
              ব্যবহারের শর্তাবলি
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
