import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import BreakingTicker from "@/components/layout/BreakingTicker";
import { getCategories, getSettings } from "@/lib/services/site";
import { listPublicArticles } from "@/lib/services/articles";

export default async function FrontendLayout({ children }: { children: React.ReactNode }) {
  const [categories, settings, breaking] = await Promise.all([
    getCategories(),
    getSettings(),
    listPublicArticles({ breaking: true, limit: 10 }),
  ]);
  const items = breaking.items.map((a) => ({ title: a.title, slug: a.slug }));

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar categories={categories} settings={settings} />
      {items.length > 0 && <BreakingTicker items={items} />}
      <div className="flex-1 flex flex-col">{children}</div>
      <Footer settings={settings} categories={categories} />
    </div>
  );
}
