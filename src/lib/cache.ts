import "server-only";
import { revalidateTag, unstable_cache } from "next/cache";

/**
 * Public read cache.
 *
 * Every public query (article lists, article by slug, categories, approved comments,
 * settings) is cached in the Next.js data cache under one tag. Pages still render per
 * request, but repeat visits skip MongoDB entirely.
 *
 * - Entries expire after CONTENT_TTL seconds, which also bounds how late a *scheduled*
 *   article can appear after its publish time.
 * - Any successful write through /api/admin/* (and an auto-approved public comment) calls
 *   invalidateContent(), so editors see their changes immediately.
 *
 * `unstable_cache` is used instead of `"use cache"` because the latter requires enabling
 * Cache Components for the whole app.
 */
export const CONTENT_TAG = "content";
export const CONTENT_TTL = 60;

export function cachedQuery<A extends unknown[], R>(fn: (...args: A) => Promise<R>, key: string) {
  return unstable_cache(fn, ["tbe", key], { tags: [CONTENT_TAG], revalidate: CONTENT_TTL });
}

/** Expire all cached public content now (route handlers need `{ expire: 0 }` for immediacy). */
export function invalidateContent() {
  try {
    revalidateTag(CONTENT_TAG, { expire: 0 });
  } catch (err) {
    // Outside a request scope (e.g. scripts) there is nothing to invalidate.
    console.warn("[cache] invalidate skipped:", (err as Error).message);
  }
}
