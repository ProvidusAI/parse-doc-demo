import { categoryLabel, pageLabel, type UiLang } from "./i18n";
import type { Manifest } from "./types";
import { MORE, SUBCATEGORIES, subcategoryName, subcategoryOf } from "./taxonomy";

/** What the new homepage's script needs, built from the site's own page list so no figure can drift from the data.
 * Pages are compact rows for the gallery: [id, page type, category index, lang (0 Arabic or bilingual, 1 English),
 * source (0 PDF, 1 photo or scan), contains (bits: 1 tables, 2 figures, 4 charts, 8 formulas, 16 stamps),
 * sub-category index within the category's list]. */
export interface BenchData {
  /** prefix for page links and thumbnails; "" = this site */
  base: string;
  /** each category with its sub-category names (only those that have pages, lib/taxonomy.ts order) */
  categories: [key: string, label: string, subs: string[]][];
  pages: [id: string, sub: string, cat: number, lang: 0 | 1, fmt: 0 | 1, has: number, group: number][];
  /** pages for the hero band, the category explorer and the marquee, by the design's name (category_subtype) */
  docs: string[];
}

const HAS: Record<string, number> = { table: 1, figure: 2, chart: 4, formula: 8, stamp: 16 };

/** The pages the design picked (file names in its assets/docs), in its order. Each is `<category>_<subtype>`. */
export const DESIGN_DOCS = [
  "financial_invoices-01", "government_official-notices-01", "research_research-papers-01", "media_newspapers-and-magazines-01",
  "financial_financial-reports-01", "legal_laws-01", "travel_transport_tickets-and-boarding-passes-01", "educational_forms-and-applications-02",
  "government_regulations-01", "statistical_statistical-reports-01", "health_medical-forms-02", "manufacturing_technical-data-sheets-02",
  "financial_receipts-04", "media_newspapers-and-magazines-02", "business_proposals-01", "municipality_permits-and-forms-08",
  "government_tender-documents-01", "postal_postal-and-customs-forms-05", "chemical_lab-forms-and-reports-01", "administrative_circulars-and-notices-01",
  "financial_utility-statements-06", "sports_registration-and-entry-forms-01", "marine_circulars-and-notices-01", "educational_study-plans-and-courses-01",
  "government_forms-and-applications-01", "media_media-kits-and-ads-01", "travel_transport_tickets-and-boarding-passes-02", "manufacturing_production-and-purchase-forms-03",
  "health_medical-forms-01", "municipality_permits-and-forms-01", "chemical_lab-forms-and-reports-02", "postal_postal-and-customs-forms-01",
  "educational_forms-and-applications-01", "marine_cargo-documents-01", "sports_event-schedules-and-programmes-01", "travel_transport_tickets-and-boarding-passes-03",
  "manufacturing_production-and-purchase-forms-01", "health_medical-forms-03", "municipality_permits-and-forms-09", "educational_records-and-reports-01",
  "chemical_safety-data-sheets-01", "postal_postal-and-customs-forms-06", "sports_match-reports-and-results-04", "manufacturing_inspection-and-quality-control-04",
  "marine_forms-and-licences-01", "municipality_permits-and-forms-02", "postal_postal-and-customs-forms-02", "educational_forms-and-applications-03",
  "manufacturing_technical-data-sheets-01", "sports_regulations-01", "other_heritage-and-museums-01",
];

/** "travel_transport_tickets-and-boarding-passes-01" → "travel_transport/tickets-and-boarding-passes-01", using the real category keys. */
export function docId(name: string, keys: string[]): string | null {
  const key = [...keys].sort((a, b) => b.length - a.length).find((k) => name.startsWith(`${k}_`));
  return key ? `${key}/${name.slice(key.length + 1)}` : null;
}

/** Page types and category names are in `lang`; ids, counts and filters are the same in both. */
export function benchData(m: Manifest, lang: UiLang = "en"): BenchData {
  const keys = m.categories.map((c) => c.key);
  const visible = new Set(m.categories.flatMap((c) => c.pages.map((p) => p.id)));
  // per category: the sub-categories its pages fall in (unlisted page types go to "More"), and each page's index
  const groups = m.categories.map((c) => {
    const list = [...(SUBCATEGORIES[c.key] ?? []), MORE];
    const of = c.pages.map((p) => { const i = subcategoryOf(c.key, p.subCategoryLabel); return i < 0 ? list.length - 1 : i; });
    const used = [...new Set(of)].sort((a, b) => a - b);
    return { names: used.map((i) => subcategoryName(list[i], lang)), of: of.map((i) => used.indexOf(i)) };
  });
  return {
    base: "",
    categories: m.categories.map((c, i) => [c.key, categoryLabel(lang, c.key, c.label), groups[i].names]),
    pages: m.categories.flatMap((c, i) =>
      c.pages.map((p, j) => [
        p.id,
        pageLabel(lang, p.subCategoryLabel),
        i,
        p.lang === "en" ? 1 : 0,
        p.format === "image" ? 1 : 0,
        (p.has ?? []).reduce((bits, h) => bits | (HAS[h] ?? 0), 0),
        groups[i].of[j],
      ] as BenchData["pages"][number]),
    ),
    // a page hidden from the site (or renamed) drops out rather than showing a broken image
    docs: DESIGN_DOCS.filter((d) => {
      const id = docId(d, keys);
      return id !== null && visible.has(id);
    }),
  };
}

/** A design page's thumbnail on this site. */
export const docThumb = (name: string, keys: string[]) => `/showcase/${docId(name, keys)}/thumb.jpg`;
