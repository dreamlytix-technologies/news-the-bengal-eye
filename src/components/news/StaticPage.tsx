export default function StaticPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <main className="flex-1 max-w-3xl mx-auto px-4 py-10 w-full">
      <h1 className="text-2xl sm:text-3xl font-black text-gray-900 mb-6" style={{ fontFamily: "var(--font-playfair)" }}>
        {title}
      </h1>
      <div className="article-content bg-white rounded-xl p-6 shadow-sm">{children}</div>
    </main>
  );
}
