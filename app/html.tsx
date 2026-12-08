// The <html> both root layouts render: app/(en)/layout.tsx for English and app/ar/layout.tsx for Arabic, so each
// language's pages carry their own lang and dir in the server HTML.
import type { Metadata } from "next";
import { IBM_Plex_Sans, IBM_Plex_Sans_Arabic, JetBrains_Mono } from "next/font/google";
import type { UiLang } from "@/lib/i18n";
import { OG_IMAGE, SITE_URL } from "@/lib/seo";
import "./globals.css";

// Three open-licence fonts: IBM Plex Sans and IBM Plex Sans Arabic share one design across both scripts; JetBrains
// Mono (providus.ai's face) sets numbers, labels and code.
const plex = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-plex" });
const plexAr = IBM_Plex_Sans_Arabic({ subsets: ["arabic"], weight: ["400", "500", "600"], variable: "--font-plex-ar" });
const mono = JetBrains_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-jetbrains" });

export const rootMetadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "ProvidusBench · Open evaluation of Arabic & English document understanding",
  description:
    "Real Arabic and English pages, every DocAI output in the open, and a transparent method for scoring document AI.",
  openGraph: { siteName: "ProvidusAI", type: "website", images: [OG_IMAGE] },
  twitter: { card: "summary_large_image" },
};

export function Html({ lang, children }: { lang: UiLang; children: React.ReactNode }) {
  return (
    <html lang={lang} dir={lang === "ar" ? "rtl" : "ltr"} className={`${plex.variable} ${plexAr.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
