"use client";

import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { SessionUser } from "@/types";
import { can, type Permission } from "@/lib/permissions";

interface Toast {
  id: number;
  kind: "success" | "error";
  message: string;
}

interface AdminCtx {
  user: SessionUser;
  can: (p: Permission) => boolean;
  toast: (message: string, kind?: Toast["kind"]) => void;
  /** Bumped whenever something changes the sidebar counters (e.g. comment moderation). */
  refreshCounts: () => void;
  countsVersion: number;
}

const Ctx = createContext<AdminCtx | null>(null);

export function AdminProvider({ user, children }: { user: SessionUser; children: React.ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);
  const [countsVersion, setCountsVersion] = useState(0);
  const nextId = useRef(1);

  const toast = useCallback((message: string, kind: Toast["kind"] = "success") => {
    const id = nextId.current++;
    setToasts((t) => [...t, { id, kind, message }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3500);
  }, []);

  const value: AdminCtx = {
    user,
    can: (p) => can(user.role, p),
    toast,
    refreshCounts: () => setCountsVersion((v) => v + 1),
    countsVersion,
  };

  return (
    <Ctx.Provider value={value}>
      {children}
      <div className="fixed bottom-4 right-4 z-[100] flex flex-col gap-2" aria-live="polite">
        {toasts.map((t) => (
          <div
            key={t.id}
            className={`px-4 py-2.5 rounded-lg shadow-lg text-xs font-medium text-white ${
              t.kind === "success" ? "bg-emerald-600" : "bg-red-600"
            }`}
          >
            {t.message}
          </div>
        ))}
      </div>
    </Ctx.Provider>
  );
}

export function useAdmin(): AdminCtx {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useAdmin must be used inside <AdminProvider>");
  return ctx;
}

/** Fetch helper hook: runs `loader` on mount and whenever `deps` change. */
export function useLoad<T>(loader: () => Promise<T>, deps: unknown[]) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [version, setVersion] = useState(0);

  useEffect(() => {
    let alive = true;
    setLoading(true);
    loader()
      .then((d) => {
        if (alive) {
          setData(d);
          setError(null);
        }
      })
      .catch((e: Error) => alive && setError(e.message))
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [...deps, version]);

  return { data, setData, error, loading, reload: () => setVersion((v) => v + 1) };
}
