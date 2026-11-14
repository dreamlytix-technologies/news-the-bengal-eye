/**
 * Image hosting rules shared by next.config.ts and components.
 *
 * Images from these hosts (and local /uploads) go through the Next.js image optimiser
 * (resized per device, AVIF/WebP, cached). Any other URL — e.g. one pasted into the media
 * picker — is rendered `unoptimized`, because next/image refuses hosts that are not listed
 * in `images.remotePatterns` and would otherwise crash the page.
 */
export const OPTIMIZED_IMAGE_HOSTS = [
  "images.unsplash.com",
  // Generated avatars for demo staff / commenters (PNG output)
  "api.dicebear.com",
  // Legacy demo data seeded before 2026-11-14
  "picsum.photos",
] as const;

/** True when next/image can optimise this src (local path or an allowed https host). */
export function canOptimize(src: string | null | undefined): boolean {
  if (!src) return false;
  if (src.startsWith("/")) return !src.startsWith("//") && !src.toLowerCase().split("?")[0].endsWith(".svg");
  try {
    const u = new URL(src);
    return u.protocol === "https:" && (OPTIMIZED_IMAGE_HOSTS as readonly string[]).includes(u.hostname);
  } catch {
    return false;
  }
}
