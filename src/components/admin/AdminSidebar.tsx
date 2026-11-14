"use client";

import Link from "next/link";
import Image from "next/image";
import { canOptimize } from "@/lib/images";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { useAdmin } from "./AdminContext";
import { api } from "@/lib/client-api";
import { fallbackAvatar } from "@/lib/format";
import type { Permission } from "@/lib/permissions";

const ICONS = {
  dashboard: "M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6",
  articles: "M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z",
  create: "M12 4v16m8-8H4",
  categories: "M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A2 2 0 013 12V7a4 4 0 014-4z",
  comments: "M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z",
  subscribers: "M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
  media: "M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z",
  analytics: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z",
  users: "M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z",
  settings: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065zM15 12a3 3 0 11-6 0 3 3 0 016 0z",
  profile: "M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z",
};

type Item = { label: string; href: string; icon: keyof typeof ICONS; perm?: Permission; group: "content" | "audience" | "system" };

const NAV: Item[] = [
  { label: "Dashboard", href: "/admin", icon: "dashboard", group: "content" },
  { label: "All Articles", href: "/admin/news", icon: "articles", perm: "articles", group: "content" },
  { label: "Add New", href: "/admin/news/create", icon: "create", perm: "articles", group: "content" },
  { label: "Categories", href: "/admin/categories", icon: "categories", perm: "categories", group: "content" },
  { label: "Media", href: "/admin/media", icon: "media", perm: "media", group: "content" },
  { label: "Comments", href: "/admin/comments", icon: "comments", perm: "comments", group: "audience" },
  { label: "Subscribers", href: "/admin/subscribers", icon: "subscribers", perm: "subscribers", group: "audience" },
  { label: "Analytics", href: "/admin/analytics", icon: "analytics", perm: "analytics", group: "audience" },
  { label: "Users", href: "/admin/users", icon: "users", perm: "users", group: "system" },
  { label: "Settings", href: "/admin/settings", icon: "settings", perm: "settings", group: "system" },
  { label: "My Profile", href: "/admin/profile", icon: "profile", group: "system" },
];

const GROUP_LABEL = { content: "Content", audience: "Audience", system: "System" };

export default function AdminSidebar() {
  const pathname = usePathname();
  const { user, can, countsVersion } = useAdmin();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [pending, setPending] = useState(0);
  const [loggingOut, setLoggingOut] = useState(false);

  useEffect(() => setMobileOpen(false), [pathname]);

  useEffect(() => {
    if (!can("comments")) return;
    api<{ counts: { pending: number } }>("/api/admin/comments?limit=1")
      .then((d) => setPending(d.counts.pending))
      .catch(() => undefined);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pathname, countsVersion]);

  const isActive = (href: string) => {
    if (href === "/admin") return pathname === "/admin";
    if (href === "/admin/news") return pathname === "/admin/news" || pathname.startsWith("/admin/news/edit");
    return pathname.startsWith(href);
  };

  const logout = async () => {
    setLoggingOut(true);
    await fetch("/api/auth/logout", { method: "POST" }).catch(() => undefined);
    window.location.href = "/login";
  };

  const items = NAV.filter((i) => !i.perm || can(i.perm));
  const groups = (["content", "audience", "system"] as const).map((g) => ({ g, items: items.filter((i) => i.group === g) }));

  return (
    <>
      <button
        onClick={() => setMobileOpen(true)}
        className="md:hidden fixed top-2.5 left-3 z-40 bg-[#0F172A] text-white p-2 rounded-lg shadow-lg"
        aria-label="Open sidebar"
      >
        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      {mobileOpen && <div className="md:hidden fixed inset-0 bg-black/50 z-40" onClick={() => setMobileOpen(false)} />}

      <aside
        className={`bg-[#0F172A] flex flex-col w-56 h-screen flex-shrink-0 overflow-y-auto fixed inset-y-0 left-0 z-50 transition-transform duration-300 ease-in-out ${
          mobileOpen ? "translate-x-0" : "-translate-x-full"
        } md:translate-x-0 md:sticky md:top-0`}
      >
        <div className="h-12 flex items-center justify-between px-3 border-b border-white/10 flex-shrink-0">
          <button onClick={() => setMobileOpen(false)} className="md:hidden text-gray-400 hover:text-white p-1" aria-label="Close sidebar">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
          <Link href="/admin" className="text-center leading-none">
            <span className="text-base font-black text-white tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
              দ্য বেঙ্গল আই
            </span>
            <span className="block text-[8px] text-gray-500 tracking-[0.25em] mt-0.5">NEWSROOM</span>
          </Link>
          <div className="w-7 md:hidden" />
        </div>

        <nav className="flex-1 pt-4 pb-3 overflow-y-auto">
          {groups.map(
            ({ g, items }) =>
              items.length > 0 && (
                <div key={g} className="px-2 space-y-0.5 mb-3">
                  <p className="text-[9px] text-gray-600 font-semibold uppercase tracking-widest px-3 mb-1.5">{GROUP_LABEL[g]}</p>
                  {items.map((item) => (
                    <Link
                      key={item.href}
                      href={item.href}
                      className={`admin-nav-item flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs transition-all ${
                        isActive(item.href)
                          ? "bg-[#C41E3A]/15 text-[#E8475F] border-l-2 border-[#C41E3A]"
                          : "text-gray-400 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <svg className="w-4 h-4 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={ICONS[item.icon]} />
                      </svg>
                      <span className="flex-1">{item.label}</span>
                      {item.href === "/admin/comments" && pending > 0 && (
                        <span className="bg-[#C41E3A] text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full">{pending}</span>
                      )}
                    </Link>
                  ))}
                </div>
              ),
          )}
          <div className="px-2">
            <Link
              href="/"
              target="_blank"
              className="flex items-center gap-2.5 px-3 py-2 rounded-lg text-xs text-gray-400 hover:text-white hover:bg-white/5 transition-all"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
              <span>View Website</span>
            </Link>
          </div>
        </nav>

        <div className="p-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <Image src={user.avatar || fallbackAvatar(user.name)} unoptimized={!canOptimize(user.avatar || fallbackAvatar(user.name))} alt={user.name} width={32} height={32} className="w-8 h-8 rounded-full object-cover flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-semibold text-white truncate">{user.name}</p>
              <p className="text-[10px] text-gray-500 truncate">
                <span className="capitalize">{user.role}</span> · {user.email}
              </p>
            </div>
            <button onClick={logout} disabled={loggingOut} className="text-gray-500 hover:text-[#E8475F] transition-colors" title="Logout" aria-label="Logout">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
              </svg>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
