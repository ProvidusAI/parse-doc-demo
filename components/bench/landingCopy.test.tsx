import { render, screen } from "@testing-library/react";
import { blogs, caseStudies } from "./articles";
import { Pricing } from "./Landing";
import { LANDING } from "./landingCopy";

const en = LANDING.en, ar = LANDING.ar;
const shape = (p: typeof en.pricing) => [p.plans.map((x) => x.features.length), p.examples.rows.length, p.comparison.map((g) => g.rows.length), p.questions.length, p.links.items.length];

test("Arabic pricing has every plan, row and question the English has, with the same marks", () => {
  expect(shape(ar.pricing)).toEqual(shape(en.pricing));
  en.pricing.comparison.forEach((g, i) => g.rows.forEach((r, j) => {
    const a = ar.pricing.comparison[i].rows[j];
    for (const k of [1, 2]) if (typeof r[k] === "boolean") expect(a[k], r[0]).toBe(r[k]);
  }));
  expect(ar.pricing.examples.rows.map((r) => r[1])).toEqual(en.pricing.examples.rows.map((r) => r[1]));
});

test("every listed case study and post has an Arabic title and excerpt", () => {
  for (const key of [...caseStudies.map((c) => c.slug), ...blogs.map((b) => b.id)]) {
    expect(ar.articles[key]?.title, key).toBeTruthy();
    expect(ar.articles[key]?.excerpt, key).toBeTruthy();
  }
});

test("pricing renders both plans and the comparison table", () => {
  render(<Pricing lang="en" />);
  for (const p of en.pricing.plans) expect(screen.getByRole("heading", { name: p.name })).toBeInTheDocument();
  expect(screen.getByRole("table")).toBeInTheDocument();
});
