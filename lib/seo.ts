import type { Metadata } from "next";
import type { UiLang } from "./i18n";
import { localePath } from "./locale";

/** The production address. Canonicals, hreflang and the sitemap point here, whatever host serves the page. */
export const SITE_URL = "https://providus.ai";

/**
 * The social card (app/opengraph-image.tsx), from the host that serves it. Canonicals may name a domain this deploy isn't
 * on yet (providus.ai, before the move), and a card URL there would show no image; Vercel names its production domain.
 */
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL;
export const OG_IMAGE = { url: host ? `https://${host}/opengraph-image` : "/opengraph-image", width: 1200, height: 630 };

/**
 * Title, description, canonical, hreflang (en, ar, x-default) and social card for a page that exists at `path` in
 * English and `/ar{path}` in Arabic. Relative URLs resolve against the root layouts' metadataBase.
 */
export function pageSeo(lang: UiLang, path: string, title: string, description?: string): Metadata {
  const url = localePath(lang, path);
  return {
    title,
    description,
    alternates: { canonical: url, languages: { en: path, ar: localePath("ar", path), "x-default": path } },
    openGraph: { title, description, url, siteName: "ProvidusAI", locale: lang === "ar" ? "ar_AE" : "en_US", type: "website", images: [OG_IMAGE] },
  };
}
