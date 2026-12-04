// Routes for the pages ported from providus.ai (case studies, blog, pricing), at /x and /ar/x.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import { loadManifest } from "@/lib/manifest";
import { blogs, caseStudies } from "./articles";
import BenchPage from "./BenchPage";
import { Article, Blogs, CaseStudies, Pricing } from "./Landing";
import { LANDING } from "./landingCopy";

const other = (lang: UiLang, path: string) => localePath(lang === "en" ? "ar" : "en", path);
const meta = (title: string, description: string): Metadata => ({ title: `${title} · ProvidusBench`, description, icons: { icon: "/brand/logo-mono.png" } });

// The blog stays out of search engines, as it is on
// providus.ai (its layout sets noindex).
const NOINDEX = { robots: { index: false, follow: true } };

async function Page({ lang, path, children }: { lang: UiLang; path: string; children: React.ReactNode }) {
  const current = path.split("/")[1] as "pricing" | "case-studies" | "blogs";
  return <BenchPage lang={lang} manifest={await loadManifest()} other={other(lang, path)} current={current}>{children}</BenchPage>;
}

export const caseStudiesMetadata = (lang: UiLang) => meta(LANDING[lang].hub.caseStudies.label, LANDING[lang].hub.caseStudies.lede);
export const CaseStudiesRoute = ({ lang }: { lang: UiLang }) => <Page lang={lang} path="/case-studies"><CaseStudies lang={lang} /></Page>;

export const caseStudyParams = () => caseStudies.map((s) => ({ slug: s.slug }));
export function caseStudyMetadata(lang: UiLang, slug: string): Metadata {
  const s = caseStudies.find((x) => x.slug === slug);
  const t = LANDING[lang].articles[slug];
  return s ? meta(t?.title ?? s.title, t?.excerpt ?? s.excerpt) : {};
}
export function CaseStudyRoute({ lang, slug }: { lang: UiLang; slug: string }) {
  if (!caseStudies.some((s) => s.slug === slug)) notFound();
  return <Page lang={lang} path={`/case-studies/${slug}`}><Article lang={lang} kind="case" id={slug} /></Page>;
}

export const blogsMetadata = (lang: UiLang): Metadata => ({ ...meta(LANDING[lang].hub.blogs.label, LANDING[lang].hub.blogs.lede), ...NOINDEX });
export const BlogsRoute = ({ lang }: { lang: UiLang }) => <Page lang={lang} path="/blogs"><Blogs lang={lang} /></Page>;

export const blogParams = () => blogs.map((b) => ({ id: b.id }));
export function blogMetadata(lang: UiLang, id: string): Metadata {
  const b = blogs.find((x) => x.id === id);
  const t = LANDING[lang].articles[id];
  return b ? { ...meta(t?.title ?? b.title, t?.excerpt ?? b.excerpt), ...NOINDEX } : NOINDEX;
}
export function BlogRoute({ lang, id }: { lang: UiLang; id: string }) {
  if (!blogs.some((b) => b.id === id)) notFound();
  return <Page lang={lang} path={`/blogs/${id}`}><Article lang={lang} kind="blog" id={id} /></Page>;
}

export const pricingMetadata = (lang: UiLang) => meta(LANDING[lang].pricing.meta.title, LANDING[lang].pricing.meta.description);
export const PricingRoute = ({ lang }: { lang: UiLang }) => <Page lang={lang} path="/pricing"><Pricing lang={lang} /></Page>;
