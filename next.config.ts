import type { NextConfig } from "next";
import { OPTIMIZED_IMAGE_HOSTS } from "./src/lib/images";

const nextConfig: NextConfig = {
  reactCompiler: true,
  poweredByHeader: false,
  async headers() {
    return [
      {
        source: "/:path*",
        headers: [
          { key: "X-Content-Type-Options", value: "nosniff" },
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
          { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
        ],
      },
    ];
  },
  images: {
    // Serve AVIF where the browser supports it (≈20-30% smaller than WebP), else WebP.
    formats: ["image/avif", "image/webp"],
    // Image URLs never change content (uploads get unique names, Unsplash IDs are fixed),
    // so optimised variants can be cached for 30 days.
    minimumCacheTTL: 60 * 60 * 24 * 30,
    qualities: [75],
    // Widest slot is the 1250px category hero; 2048/3840 variants were never useful.
    deviceSizes: [640, 750, 828, 1080, 1200, 1600, 1920],
    // Single source of truth shared with canOptimize() in src/lib/images.ts.
    remotePatterns: OPTIMIZED_IMAGE_HOSTS.map((hostname) => ({ protocol: "https" as const, hostname })),
  },
};

export default nextConfig;
