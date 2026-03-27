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
    default: "KHABARWALA — हर गाँव की खबर | India's Village Newsroom",
    template: "%s | KHABARWALA",
  },
  description:
    "India's most ground-rooted news portal. Real stories from villages, towns and cities — brought to you by Khabarwala, the village newsman. Breaking news, politics, sports, technology and more.",
  keywords: ["India news", "village news", "khabarwala", "breaking news", "hindi news", "gram khabar", "local news india"],
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "KHABARWALA",
    title: "KHABARWALA — हर गाँव की खबर",
    description: "India's ground-rooted news portal. Real stories from villages to cities.",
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
