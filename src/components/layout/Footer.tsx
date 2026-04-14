"use client";

import Link from "next/link";
export default function Footer() {
  return (
    <footer className="bg-[#0D1117] text-gray-300">
      {/* Unified minimal footer */}
      <div className="max-w-7xl mx-auto px-4 py-10">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
          {/* Brand */}
          <div className="text-center lg:text-left max-w-md">
            <Link href="/" className="inline-block">
              <span
                className="text-2xl font-black text-white tracking-tight"
                style={{ fontFamily: "var(--font-playfair)" }}
              >
                The Bengal Eye
              </span>
              <div className="text-[11px] text-gray-500 tracking-[0.2em] uppercase mt-0.5">
                আমার আপনার কথা
              </div>
            </Link>
            <p className="text-xs text-gray-400 mt-2">
              Bengal's ground-rooted newsroom — bringing you sports, social
              media buzz and local stories from every corner of Bengal and
              beyond.
            </p>
          </div>

          {/* Newsletter + socials */}
          <div className="flex flex-col items-center lg:items-end gap-2">
            <div className="text-center lg:text-right">
              <p className="text-sm font-semibold text-white">
                Get The Bengal Eye Daily
              </p>
              <p className="text-xs text-gray-500">
                Top stories delivered to your inbox every morning
              </p>
            </div>
            <form
              className="flex items-center bg-gray-900/60 border border-gray-800 rounded-full pl-4 pr-1 py-1 focus-within:border-[#C41E3A] transition-colors"
              onSubmit={(e) => e.preventDefault()}
            >
              <input
                type="email"
                placeholder="your@email.com"
                className="bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none w-full sm:w-48"
              />
              <button
                type="submit"
                className="px-4 py-1.5 bg-[#C41E3A] text-white text-xs font-semibold rounded-full hover:bg-[#9B1530] transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 py-2.5 flex flex-wrap items-center justify-between gap-2">
          <p className="text-[11px] text-gray-600">
            © 2025 The Bengal Eye Media Group.
          </p>
          <div className="flex items-center gap-3">
            {["Privacy Policy", "Terms of Service"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[11px] text-gray-600 hover:text-white transition-colors"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
