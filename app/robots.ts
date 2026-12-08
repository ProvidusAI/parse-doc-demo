import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/seo";

// Everything is open to crawlers, AI ones included. Staging and previews say noindex in a header instead (next.config.ts),
// which crawlers can only read on pages they're allowed to fetch.
export default function robots(): MetadataRoute.Robots {
  return { rules: { userAgent: "*", allow: "/" }, sitemap: `${SITE_URL}/sitemap.xml` };
}
