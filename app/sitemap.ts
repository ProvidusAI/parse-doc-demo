import type { MetadataRoute } from "next";
import { caseStudies } from "@/components/bench/articles";
import { WORKFLOWS } from "@/components/bench/workflowData";
import { localePath } from "@/lib/locale";
import { SITE_URL } from "@/lib/seo";

// The indexed pages, each in English and Arabic. Left out: the blog and the single dataset pages (noindex) and
// /methodology (a redirect).
const PATHS = [
  "/",
  "/benchmarks",
  "/dataset",
  "/leaderboard",
  "/industries",
  ...WORKFLOWS.map((w) => `/industries/${w.slug}`),
  "/integrations",
  "/pricing",
  "/case-studies",
  ...caseStudies.map((s) => `/case-studies/${s.slug}`),
];

export default function sitemap(): MetadataRoute.Sitemap {
  const url = (p: string) => `${SITE_URL}${p === "/" ? "" : p}`;
  return PATHS.flatMap((path) => {
    const languages = { en: url(path), ar: url(localePath("ar", path)) };
    return [{ url: languages.en, alternates: { languages } }, { url: languages.ar, alternates: { languages } }];
  });
}
