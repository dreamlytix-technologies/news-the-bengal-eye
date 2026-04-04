import type { Metadata } from "next";
import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
  display: "swap",
  weight: ["400", "500", "600", "700", "800", "900"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm",
  display: "swap",
  weight: ["300", "400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: "The Bengal Eye — আমার আপনার কথা | Bengal's Newsroom",
    template: "%s | The Bengal Eye",
  },
  description:
    "Bengal's ground-rooted news portal — sports, social media and local stories from every corner of Bengal and India.",
  keywords: ["Bengal news", "the bengal eye", "breaking news", "bengali news", "local news", "sports", "social media"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "The Bengal Eye",
    title: "The Bengal Eye — আমার আপনার কথা",
    description: "Bengal's ground-rooted news portal. Real stories from every corner.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${dmSans.variable}`}>
      <body className="min-h-screen flex flex-col bg-[#F9F8F6]">{children}</body>
    </html>
  );
}
