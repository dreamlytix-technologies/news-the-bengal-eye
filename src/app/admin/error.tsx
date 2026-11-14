"use client";

import { useEffect } from "react";

export default function AdminError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="flex-1 flex items-center justify-center p-8">
      <div className="max-w-md text-center bg-white rounded-xl border border-gray-100 shadow-sm p-6">
        <h1 className="text-base font-bold text-gray-900">Something went wrong</h1>
        <p className="mt-1 text-xs text-gray-500">This page failed to load. Your data is safe — try again.</p>
        <button onClick={reset} className="mt-4 px-3 py-1.5 bg-[#C41E3A] text-white text-xs font-medium rounded-lg hover:bg-[#9B1530]">
          Try again
        </button>
        {error.digest && <p className="mt-4 text-[10px] text-gray-400">Ref: {error.digest}</p>}
      </div>
    </div>
  );
}
