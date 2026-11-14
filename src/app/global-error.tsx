"use client";

// Last-resort error page (replaces the root layout, so it must render <html> itself).
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="bn">
      <body style={{ fontFamily: "system-ui, sans-serif", textAlign: "center", padding: "6rem 1rem", background: "#F9F8F6" }}>
        <h1 style={{ color: "#C41E3A", fontSize: "1.5rem" }}>দুঃখিত, কিছু একটা সমস্যা হয়েছে</h1>
        <p style={{ color: "#6b7280" }}>Something went wrong. Please try again.</p>
        <button
          onClick={reset}
          style={{ marginTop: "1rem", padding: "0.5rem 1rem", background: "#C41E3A", color: "#fff", border: 0, borderRadius: 8, cursor: "pointer" }}
        >
          আবার চেষ্টা করুন
        </button>
      </body>
    </html>
  );
}
