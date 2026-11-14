"use client";

import { useState } from "react";
import type { Comment } from "@/types";
import { bnTimeAgo, toBnDigits } from "@/lib/format";

export default function CommentSection({ articleId, initialComments }: { articleId: string; initialComments: Comment[] }) {
  const [comments, setComments] = useState(initialComments);
  const [form, setForm] = useState({ name: "", email: "", content: "", website: "" });
  const [state, setState] = useState<{ kind: "idle" | "loading" | "pending" | "approved" | "error"; msg?: string }>({
    kind: "idle",
  });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/comments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ article: articleId, ...form }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "মন্তব্য পাঠানো যায়নি");
      if (data.status === "approved") {
        const r = await fetch(`/api/comments?article=${articleId}`);
        if (r.ok) setComments((await r.json()).items);
      }
      setState({ kind: data.status === "approved" ? "approved" : "pending" });
      setForm({ name: "", email: "", content: "", website: "" });
    } catch (err) {
      setState({ kind: "error", msg: (err as Error).message });
    }
  };

  const input =
    "w-full px-3 py-2.5 border border-gray-200 rounded-lg bg-white text-sm focus:outline-none focus:border-gray-400 placeholder:text-gray-400";

  return (
    <section className="mt-10 border-t border-gray-200 pt-6" id="comments">
      <h3 className="text-lg font-bold text-gray-900 mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
        মন্তব্য ({toBnDigits(comments.length)})
      </h3>

      {comments.length > 0 ? (
        <div className="space-y-4 mb-8">
          {comments.map((c) => (
            <div key={c.id} className="flex items-start gap-3">
              <div className="w-9 h-9 rounded-full bg-[#C41E3A]/10 text-[#C41E3A] font-bold flex items-center justify-center flex-shrink-0">
                {c.name.charAt(0)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-baseline gap-2">
                  <span className="font-semibold text-sm text-gray-900">{c.name}</span>
                  <span className="text-[11px] text-gray-400" suppressHydrationWarning>
                    {bnTimeAgo(c.date)}
                  </span>
                </div>
                <p className="text-sm text-gray-700 mt-0.5 leading-relaxed whitespace-pre-line">{c.content}</p>
                {c.reply && (
                  <div className="mt-2 ml-2 pl-3 border-l-2 border-[#C41E3A]/40">
                    <p className="text-[11px] font-semibold text-[#C41E3A]">{c.repliedBy || "সম্পাদকমণ্ডলী"} · উত্তর</p>
                    <p className="text-sm text-gray-600 leading-relaxed">{c.reply}</p>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      ) : (
        <p className="text-sm text-gray-400 mb-6">এখনও কোনো মন্তব্য নেই। প্রথম মন্তব্যটি আপনিই করুন।</p>
      )}

      <div className="bg-white rounded-xl p-4 shadow-sm">
        <h4 className="text-sm font-semibold text-gray-800 mb-3">আপনার মতামত লিখুন</h4>
        {state.kind === "pending" && (
          <p className="mb-3 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            ধন্যবাদ! আপনার মন্তব্য অনুমোদনের অপেক্ষায় রয়েছে।
          </p>
        )}
        {state.kind === "approved" && (
          <p className="mb-3 text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            ধন্যবাদ! আপনার মন্তব্য প্রকাশিত হয়েছে।
          </p>
        )}
        {state.kind === "error" && (
          <p className="mb-3 text-sm text-red-700 bg-red-50 border border-red-200 rounded-lg px-3 py-2">{state.msg}</p>
        )}
        <form onSubmit={submit} className="flex flex-col gap-3">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              maxLength={80}
              placeholder="আপনার নাম *"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className={input}
            />
            <input
              type="email"
              maxLength={120}
              placeholder="ইমেল (প্রকাশিত হবে না)"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className={input}
            />
          </div>
          {/* Honeypot field: hidden from people, bots fill it in */}
          <input
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
            className="hidden"
            aria-hidden="true"
          />
          <textarea
            required
            rows={3}
            maxLength={2000}
            placeholder="মন্তব্য লিখুন… *"
            value={form.content}
            onChange={(e) => setForm({ ...form, content: e.target.value })}
            className={`${input} resize-none`}
          />
          <div className="flex items-center justify-between gap-3">
            <p className="text-[11px] text-gray-400">মন্তব্য মডারেশনের পর প্রকাশিত হয়। শালীনতা বজায় রাখুন।</p>
            <button
              type="submit"
              disabled={state.kind === "loading"}
              className="px-5 py-2 bg-gray-900 text-white text-sm font-medium rounded-lg hover:bg-gray-800 transition-colors disabled:opacity-60"
            >
              {state.kind === "loading" ? "পাঠানো হচ্ছে…" : "মন্তব্য পাঠান"}
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
