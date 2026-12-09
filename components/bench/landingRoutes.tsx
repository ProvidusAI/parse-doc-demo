// Routes for the pages ported from providus.ai (case studies, blog, pricing), at /x and /ar/x.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import { loadManifest } from "@/lib/manifest";
import { getPost, getSlugs } from "@/sanity/blog";
import { caseStudies } from "./articles";
import BenchPage from "./BenchPage";
import { Article, BlogArticle, Blogs, CaseStudies, Pricing } from "./Landing";
import { LANDING } from "./landingCopy";
import { meta } from "./routes";

const other = (lang: UiLang, path: string) => localePath(lang === "en" ? "ar" : "en", path);

// The blog stays out of search engines, as it is on
// providus.ai (its layout sets noindex).
const NOINDEX = { robots: { index: false, follow: true } };

async function Page({ lang, path, children }: { lang: UiLang; path: string; children: React.ReactNode }) {
  const current = path.split("/")[1] as "pricing" | "case-studies" | "blogs";
  return <BenchPage lang={lang} manifest={await loadManifest()} other={other(lang, path)} current={current}>{children}</BenchPage>;
}

export const caseStudiesMetadata = (lang: UiLang) => meta(lang, "/case-studies", LANDING[lang].hub.caseStudies.label, LANDING[lang].hub.caseStudies.lede);
export const CaseStudiesRoute = ({ lang }: { lang: UiLang }) => <Page lang={lang} path="/case-studies"><CaseStudies lang={lang} /></Page>;

export const caseStudyParams = () => caseStudies.map((s) => ({ slug: s.slug }));
export function caseStudyMetadata(lang: UiLang, slug: string): Metadata {
  const s = caseStudies.find((x) => x.slug === slug);
  const t = LANDING[lang].articles[slug];
  return s ? meta(lang, `/case-studies/${slug}`, t?.title ?? s.title, t?.excerpt ?? s.excerpt) : {};
}
export function CaseStudyRoute({ lang, slug }: { lang: UiLang; slug: string }) {
  if (!caseStudies.some((s) => s.slug === slug)) notFound();
  return <Page lang={lang} path={`/case-studies/${slug}`}><Article lang={lang} id={slug} /></Page>;
}

export const blogsMetadata = (lang: UiLang): Metadata => ({ ...meta(lang, "/blogs", LANDING[lang].hub.blogs.label, LANDING[lang].hub.blogs.lede), ...NOINDEX });
export const BlogsRoute = ({ lang }: { lang: UiLang }) => <Page lang={lang} path="/blogs"><Blogs lang={lang} /></Page>;

// Posts come from Sanity (sanity/blog.ts); a post published after the last deploy is built on its first visit.
export const blogParams = async () => (await getSlugs()).map((id) => ({ id }));
export async function blogMetadata(lang: UiLang, id: string): Promise<Metadata> {
  const p = await getPost(lang, id);
  return p ? { ...meta(lang, `/blogs/${id}`, p.title, p.excerpt), ...NOINDEX } : NOINDEX;
}
export async function BlogRoute({ lang, id }: { lang: UiLang; id: string }) {
  const post = await getPost(lang, id);
  if (!post) notFound();
  return <Page lang={lang} path={`/blogs/${id}`}><BlogArticle lang={lang} post={post} /></Page>;
}

export const pricingMetadata = (lang: UiLang) => meta(lang, "/pricing", LANDING[lang].pricing.meta.title, LANDING[lang].pricing.meta.description);
export const PricingRoute = ({ lang }: { lang: UiLang }) => <Page lang={lang} path="/pricing"><Pricing lang={lang} /></Page>;
