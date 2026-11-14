import type { Metadata } from "next";
import StaticPage from "@/components/news/StaticPage";
import { getSettings } from "@/lib/services/site";

export const metadata: Metadata = { title: "আমাদের কথা" };

export default async function AboutPage() {
  const s = await getSettings();
  return (
    <StaticPage title="আমাদের কথা">
      <p>
        {s.siteName} বাংলার একটি স্বাধীন ডিজিটাল সংবাদমাধ্যম। আমাদের লক্ষ্য — কলকাতা থেকে সুন্দরবন, দার্জিলিং থেকে দিঘা,
        বাংলার প্রতিটি প্রান্তের খবর নির্ভুল, দ্রুত এবং নিরপেক্ষভাবে পাঠকের কাছে পৌঁছে দেওয়া।
      </p>
      <h2>আমরা কী করি</h2>
      <p>
        রাজনীতি, খেলা, প্রযুক্তি, সোশ্যাল মিডিয়া এবং স্থানীয় খবর — প্রতিটি বিভাগে আমাদের অভিজ্ঞ সাংবাদিকেরা সরেজমিনে খবর
        সংগ্রহ করেন এবং যাচাই করে প্রকাশ করেন।
      </p>
      <h2>যোগাযোগ</h2>
      <p>
        খবর, মতামত বা সংশোধনের জন্য আমাদের লিখুন: <a href={`mailto:${s.adminEmail}`}>{s.adminEmail}</a>
      </p>
    </StaticPage>
  );
}
