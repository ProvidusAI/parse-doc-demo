import type { Metadata } from "next";
import { benchData } from "@/lib/bench";
import type { UiLang } from "@/lib/i18n";
import { loadManifest } from "@/lib/manifest";
import { pageSeo } from "@/lib/seo";
import { PAI } from "./copy";

export const paiMetadata = (lang: UiLang): Metadata => pageSeo(lang, "/", PAI[lang].meta.title, PAI[lang].meta.description);

/** The dataset's live page and category counts, for the Learn More card about ProvidusBench. */
export async function paiCounts() {
  const data = benchData(await loadManifest());
  return { pages: data.pages.length, cats: data.categories.length };
}
