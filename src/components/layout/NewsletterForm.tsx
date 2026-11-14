"use client";

import { useState } from "react";

export default function NewsletterForm() {
  const [email, setEmail] = useState("");
  const [state, setState] = useState<{ kind: "idle" | "loading" | "ok" | "error"; msg?: string }>({ kind: "idle" });

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setState({ kind: "loading" });
    try {
      const res = await fetch("/api/subscribers", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "সাবস্ক্রাইব করা যায়নি");
      setState({
        kind: "ok",
        msg: data.status === "already-subscribed" ? "আপনি আগেই সাবস্ক্রাইব করেছেন।" : "ধন্যবাদ! সাবস্ক্রিপশন সফল হয়েছে।",
      });
      setEmail("");
    } catch (err) {
      setState({ kind: "error", msg: (err as Error).message });
    }
  };

  return (
    <div className="flex flex-col items-center lg:items-end gap-1.5">
      <form
        onSubmit={submit}
        className="flex items-center bg-gray-900/60 border border-gray-800 rounded-full pl-4 pr-1 py-1 focus-within:border-[#C41E3A] transition-colors"
      >
        <input
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="আপনার ইমেল"
          aria-label="ইমেল"
          className="bg-transparent text-sm text-white placeholder-gray-500 focus:outline-none w-full sm:w-52"
        />
        <button
          type="submit"
          disabled={state.kind === "loading"}
          className="px-4 py-1.5 bg-[#C41E3A] text-white text-xs font-semibold rounded-full hover:bg-[#9B1530] transition-colors disabled:opacity-60 whitespace-nowrap"
        >
          {state.kind === "loading" ? "অপেক্ষা করুন…" : "সাবস্ক্রাইব"}
        </button>
      </form>
      {state.msg && (
        <p className={`text-xs ${state.kind === "ok" ? "text-emerald-400" : "text-red-400"}`} role="status">
          {state.msg}
        </p>
      )}
    </div>
  );
}
