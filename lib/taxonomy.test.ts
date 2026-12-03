import fs from "node:fs";
import path from "node:path";
import { CATEGORY_AR } from "./i18n";
import { loadManifest } from "./manifest";
import { SUBCATEGORIES, subcategoryOf } from "./taxonomy";

test("every category has sub-categories, each named in both languages, and no page type is in two of them", () => {
  expect(Object.keys(SUBCATEGORIES).sort()).toEqual(Object.keys(CATEGORY_AR).sort());
  for (const [key, subs] of Object.entries(SUBCATEGORIES)) {
    const types = subs.flatMap(([en, ar, t]) => {
      expect(en && ar && t.length, `${key} › ${en}`).toBeTruthy();
      return t.map((x) => x.toLowerCase());
    });
    expect(new Set(types).size, key).toBe(types.length);
  }
});

test("page types match their sub-category whatever their case", () => {
  expect(subcategoryOf("financial", "Invoices")).toBe(0);
  expect(subcategoryOf("financial", " receipts ")).toBe(1);
  expect(subcategoryOf("chemical", "SAFETY DATA SHEETS")).toBe(0);
  expect(subcategoryOf("financial", "Bank statements")).toBe(-1);
  expect(subcategoryOf("nope", "Invoices")).toBe(-1);
});

// The page data isn't in git; where it is, every page type on the site must have a sub-category (none fall into More).
const hasData = fs.existsSync(path.join(process.cwd(), "public", "showcase", "manifest.json"));
test.runIf(hasData)("every page type on the site has a sub-category", async () => {
  const m = await loadManifest();
  const missing = m.categories.flatMap((c) =>
    c.pages.filter((p) => subcategoryOf(c.key, p.subCategoryLabel) < 0).map((p) => `${c.key}: ${p.subCategoryLabel}`));
  expect([...new Set(missing)]).toEqual([]);
});
