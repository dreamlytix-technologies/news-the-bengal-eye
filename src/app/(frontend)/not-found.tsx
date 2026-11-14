import Link from "next/link";

export default function NotFound() {
  return (
    <main className="flex-1 flex items-center justify-center py-24 px-4">
      <div className="text-center">
        <h1 className="text-6xl font-black text-gray-200 mb-4" style={{ fontFamily: "var(--font-playfair)" }}>
          ৪০৪
        </h1>
        <p className="text-gray-600 mb-6">দুঃখিত, এই পাতাটি খুঁজে পাওয়া যায়নি।</p>
        <Link href="/" className="px-6 py-3 bg-[#C41E3A] text-white rounded-lg font-medium hover:bg-[#9B1530] transition-colors">
          প্রচ্ছদে ফিরুন
        </Link>
      </div>
    </main>
  );
}
