"use client";

import Link from "next/link";
import Image from "next/image";
import { canOptimize } from "@/lib/images";
import { usePathname, useRouter } from "next/navigation";
import { useState } from "react";
import type { Category, SiteSettings } from "@/types";
import { bnDateLong } from "@/lib/format";
import { SocialIcon } from "./SocialIcons";

export default function Navbar({ categories, settings }: { categories: Category[]; settings: SiteSettings }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const router = useRouter();
  const pathname = usePathname();

  const today = bnDateLong(new Date());

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    if (!q) return;
    setSearchOpen(false);
    router.push(`/search?q=${encodeURIComponent(q)}`);
  };

  const socials = [
    { key: "facebook", url: settings.facebookUrl, label: "Facebook", hover: "hover:text-[#1877F2]" },
    { key: "twitter", url: settings.twitterUrl, label: "X", hover: "hover:text-white" },
    { key: "instagram", url: settings.instagramUrl, label: "Instagram", hover: "hover:text-[#E1306C]" },
    { key: "youtube", url: settings.youtubeUrl, label: "YouTube", hover: "hover:text-[#FF0000]" },
  ].filter((s) => s.url);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const linkClass = (href: string) =>
    `px-3 py-1.5 text-[15px] font-medium transition-colors rounded ${
      isActive(href) ? "text-[#C41E3A]" : "text-gray-700 hover:text-[#C41E3A]"
    }`;

  return (
    <header className="bg-white sticky top-0 z-50 shadow-sm">
      {/* Top info bar */}
      <div className="bg-[#1F2937] text-white text-xs py-2">
        <div className="max-w-7xl mx-auto px-4 flex items-center justify-between gap-3">
          <span className="text-gray-400 hidden sm:block" suppressHydrationWarning>
            {today}
          </span>
          <span className="font-semibold text-[#E8475F] tracking-wide text-xs">{settings.tagline}</span>
          <div className="flex items-center gap-3">
            {socials.map((s) => (
              <a
                key={s.key}
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                className={`text-gray-400 transition-colors ${s.hover}`}
                aria-label={s.label}
              >
                <SocialIcon name={s.key} className="w-3.5 h-3.5" />
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Main navbar */}
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex flex-col leading-none group">
          {settings.logoUrl ? (
            <Image
              src={settings.logoUrl}
              alt={settings.siteName}
              width={240}
              height={40}
              sizes="240px"
              loading="eager"
              unoptimized={!canOptimize(settings.logoUrl)}
              className="h-10 w-auto"
            />
          ) : (
            <span
              className="text-2xl sm:text-3xl font-black tracking-tight text-[#111827] group-hover:text-[#C41E3A] transition-colors"
              style={{ fontFamily: "var(--font-playfair)" }}
            >
              {settings.siteName}
            </span>
          )}
          <span className="text-[11px] text-gray-500 tracking-[0.15em] mt-1">THE BENGAL EYE</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-1">
          <Link href="/" className={linkClass("/")}>
            প্রচ্ছদ
          </Link>
          {categories.map((cat) => (
            <Link key={cat.slug} href={`/category/${cat.slug}`} className={linkClass(`/category/${cat.slug}`)}>
              {cat.name}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setSearchOpen(!searchOpen)}
            className="p-2 text-gray-600 hover:text-[#C41E3A] transition-colors rounded-full hover:bg-red-50"
            aria-label="খুঁজুন"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </button>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="lg:hidden p-2 text-gray-700 hover:text-[#C41E3A] transition-colors"
            aria-label="মেনু"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d={menuOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16M4 18h16"}
              />
            </svg>
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-gray-100 bg-white px-4 py-3">
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto flex gap-2">
            <input
              type="search"
              placeholder="খবর, বিষয় বা ব্যক্তির নাম লিখে খুঁজুন…"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2.5 border border-gray-200 rounded-lg text-sm text-gray-800 placeholder-gray-400 focus:outline-none focus:ring-1 focus:ring-gray-300"
              autoFocus
            />
            <button
              type="submit"
              className="px-5 py-2.5 bg-[#C41E3A] text-white text-sm font-medium rounded-lg hover:bg-[#9B1530] transition-colors"
            >
              খুঁজুন
            </button>
          </form>
        </div>
      )}

      {menuOpen && (
        <div className="lg:hidden bg-white border-t border-gray-100 shadow-lg">
          <nav className="max-w-7xl mx-auto px-4 py-3 flex flex-col gap-1">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="px-3 py-2.5 text-sm font-medium text-gray-700 hover:text-[#C41E3A] hover:bg-red-50 rounded transition-colors"
            >
              প্রচ্ছদ
            </Link>
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/category/${cat.slug}`}
                onClick={() => setMenuOpen(false)}
                className="px-3 py-2.5 text-sm font-medium text-gray-700 hover:bg-red-50 rounded transition-colors flex items-center gap-2"
              >
                <span className="w-2 h-2 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                {cat.name}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
