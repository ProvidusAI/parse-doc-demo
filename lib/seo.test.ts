import { describe, expect, it } from "vitest";
import sitemap from "@/app/sitemap";
import { pageSeo } from "./seo";

describe("seo", () => {
  it("gives an Arabic page its own canonical and both language alternates", () => {
    const m = pageSeo("ar", "/pricing", "t", "d");
    expect(m.alternates).toEqual({ canonical: "/ar/pricing", languages: { en: "/pricing", ar: "/ar/pricing", "x-default": "/pricing" } });
    expect(m.openGraph).toMatchObject({ url: "/ar/pricing", locale: "ar_AE" });
  });

  it("lists every indexed page in both languages, and no blog or single dataset page", () => {
    const urls = sitemap().map((e) => e.url);
    expect(urls).toContain("https://providus.ai");
    expect(urls).toContain("https://providus.ai/ar");
    expect(urls).toContain("https://providus.ai/ar/industries/healthcare");
    expect(urls).toContain("https://providus.ai/dataset");
    expect(urls.filter((u) => /\/(blogs|dataset\/|methodology)/.test(u))).toEqual([]);
    expect(urls.length % 2).toBe(0);
  });
});
