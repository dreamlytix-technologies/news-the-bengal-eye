"use client";

import { useState } from "react";
import { SocialIcon } from "@/components/layout/SocialIcons";

export default function ShareButtons({ url, title }: { url: string; title: string }) {
  const [copied, setCopied] = useState(false);
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { key: "facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, bg: "bg-[#1877F2]", label: "Facebook" },
    { key: "twitter", href: `https://twitter.com/intent/tweet?url=${u}&text=${t}`, bg: "bg-black", label: "X" },
    { key: "whatsapp", href: `https://wa.me/?text=${t}%20${u}`, bg: "bg-[#25D366]", label: "WhatsApp" },
    { key: "linkedin", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, bg: "bg-[#0A66C2]", label: "LinkedIn" },
    { key: "telegram", href: `https://t.me/share/url?url=${u}&text=${t}`, bg: "bg-[#229ED9]", label: "Telegram" },
  ];

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard blocked */
    }
  };

  return (
    <div className="flex items-center gap-2 mb-6 flex-wrap">
      <span className="text-xs text-gray-400">শেয়ার করুন</span>
      {links.map((l) => (
        <a
          key={l.key}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          title={l.label}
          aria-label={`${l.label}-এ শেয়ার করুন`}
          className={`w-7 h-7 flex items-center justify-center rounded-full ${l.bg} text-white hover:opacity-80 transition-opacity`}
        >
          <SocialIcon name={l.key} className="w-3.5 h-3.5" />
        </a>
      ))}
      <button
        type="button"
        onClick={copy}
        className="h-7 px-3 rounded-full border border-gray-200 text-xs text-gray-600 hover:bg-gray-100 transition-colors"
      >
        {copied ? "লিংক কপি হয়েছে ✓" : "লিংক কপি"}
      </button>
    </div>
  );
}
