"use client";

import { useEffect } from "react";

/** Counts one view per article per browser session. */
export default function ViewTracker({ slug }: { slug: string }) {
  useEffect(() => {
    const key = `tbe-viewed:${slug}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, "1");
    } catch {
      /* storage unavailable — still count */
    }
    fetch(`/api/articles/${encodeURIComponent(slug)}/view`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ referrer: document.referrer }),
      keepalive: true,
    }).catch(() => undefined);
  }, [slug]);
  return null;
}
