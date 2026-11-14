"use client";

import Link from "next/link";
import { useEffect } from "react";

// Friendly Bengali error page for the public site (e.g. the database is briefly unreachable).
export default function FrontendError({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="flex-1 max-w-xl mx-auto px-4 py-24 text-center">
      <p className="text-5xl font-black text-[#C41E3A]" style={{ fontFamily: "var(--font-playfair)" }}>
        দুঃখিত
      </p>
      <h1 className="mt-4 text-xl font-bold text-gray-900">পাতাটি এই মুহূর্তে খোলা যাচ্ছে না</h1>
      <p className="mt-2 text-sm text-gray-500">একটু পরে আবার চেষ্টা করুন।</p>
      <div className="mt-6 flex justify-center gap-3">
        <button onClick={reset} className="px-4 py-2 bg-[#C41E3A] text-white text-sm font-semibold rounded-lg hover:bg-[#9B1530]">
          আবার চেষ্টা করুন
        </button>
        <Link href="/" className="px-4 py-2 border border-gray-300 text-sm font-semibold rounded-lg hover:bg-gray-50">
          প্রচ্ছদে ফিরুন
        </Link>
      </div>
      {error.digest && <p className="mt-6 text-[10px] text-gray-400">Ref: {error.digest}</p>}
    </main>
  );
}
