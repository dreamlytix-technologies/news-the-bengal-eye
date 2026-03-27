"use client";

import Link from "next/link";
import { categories } from "@/lib/data";

export default function Footer() {
  const footerLinks = {
    Company: ["About Us", "Careers", "Advertise With Us", "Contact"],
    Services: ["E-Paper", "RSS Feed", "Newsletter", "Print Edition"],
  };

  return (
    <footer className="bg-[#111827] text-gray-300">
      {/* Main footer */}
      <div className="max-w-7xl mx-auto px-4 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2">
            <Link href="/" className="inline-block mb-4">
              <span className="text-3xl font-black text-white tracking-tight" style={{ fontFamily: "var(--font-playfair)" }}>
                KHABARWALA
              </span>
              <div className="text-xs text-gray-500 tracking-[0.2em] uppercase mt-0.5">গ্রামের মাটির খবর</div>
            </Link>
            <p className="text-sm text-gray-400 leading-relaxed mb-5 max-w-sm">
              India's most ground-rooted Bengali news portal. Started by a village newsman from West Bengal, Khabarwala brings real stories from every corner of India —
              গ্রাম থেকে দিল্লি পর্যন্ত।
            </p>
            {/* Social links */}
            <div className="flex items-center gap-3">
              {[
                { label: "Facebook", href: "#", color: "hover:bg-[#1877F2]" },
                { label: "Twitter", href: "#", color: "hover:bg-[#1DA1F2]" },
                { label: "YouTube", href: "#", color: "hover:bg-[#FF0000]" },
                { label: "Instagram", href: "#", color: "hover:bg-[#E1306C]" },
              ].map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  className={`w-9 h-9 bg-gray-700 ${s.color} rounded-full flex items-center justify-center transition-colors text-xs font-bold text-white`}
                  aria-label={s.label}
                >
                  {s.label[0]}
                </a>
              ))}
            </div>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-gray-700">Categories</h4>
            <ul className="space-y-3">
              {categories.map((cat) => (
                <li key={cat.slug}>
                  <Link href={`/category/${cat.slug}`} className="text-sm text-gray-400 hover:text-[#C41E3A] transition-colors flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full flex-shrink-0" style={{ background: cat.color }} />
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Footer link groups */}
          {Object.entries(footerLinks).map(([group, links]) => (
            <div key={group}>
              <h4 className="text-white font-semibold text-sm uppercase tracking-wider mb-4 pb-2 border-b border-gray-700">{group}</h4>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link}>
                    <a href="#" className="text-sm text-gray-400 hover:text-white transition-colors">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter strip */}
      <div className="border-t border-gray-800 bg-[#0D1117]">
        <div className="max-w-7xl mx-auto px-4 py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white">Get KHABARWALA Daily</p>
            <p className="text-xs text-gray-500">Top stories delivered to your inbox every morning</p>
          </div>
          <form className="flex gap-2 w-full sm:w-auto" onSubmit={(e) => e.preventDefault()}>
            <input
              type="email"
              placeholder="your@email.com"
              className="px-4 py-2 bg-gray-800 border border-gray-700 rounded text-sm text-white placeholder-gray-500 focus:outline-none focus:border-[#C41E3A] w-full sm:w-64"
            />
            <button type="submit" className="px-4 py-2 bg-[#C41E3A] text-white text-sm font-medium rounded hover:bg-[#9B1530] transition-colors whitespace-nowrap">
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-gray-600">© 2025 KHABARWALA Media Group.</p>
          <div className="flex items-center gap-3">
            {["Privacy Policy", "Terms of Service", "Cookie Policy", "DMCA", "Disclaimer"].map((item) => (
              <a key={item} href="#" className="text-[11px] text-gray-600 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
