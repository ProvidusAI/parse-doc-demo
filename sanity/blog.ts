// Reading blog posts from Sanity. Pages ask again at most once a minute, so a post published in the Studio shows on
// the site within about a minute, without a new deploy. Only published posts are public; drafts never reach the site.
import { createImageUrlBuilder, type SanityImageSource } from "@sanity/image-url";
import { createClient } from "next-sanity";
import type { UiLang } from "@/lib/i18n";
import { apiVersion, dataset, projectId } from "./env";

// No API CDN: pages are cached by Next, and a publish must show at once, not after the CDN catches up.
const client = createClient({ projectId, dataset, apiVersion, useCdn: false });
const REVALIDATE = 60;
// Every blog request carries this tag; app/api/revalidate clears it when Sanity reports a publish.
export const POST_TAG = "post";

export interface Post {
  slug: string;
  title: string;
  excerpt: string;
  tags: string[];
  author: string;
  date: string;
  readTime: string;
  image: string;
  /** Portable Text; the Arabic body when the post has one */
  body: unknown[];
  /** the body is the English one, shown on the Arabic site */
  englishBody: boolean;
}

interface Raw {
  slug: string;
  title: string; excerpt: string; tags: string[] | null; body: unknown[] | null; text: string | null;
  titleAr: string | null; excerptAr: string | null; tagsAr: string[] | null; bodyAr: unknown[] | null; textAr: string | null;
  author: string; publishedAt: string; image: SanityImageSource;
}

// The address is the slug's last part, so "/blogs/docai" typed in the Studio still means /blogs/docai.
const SLUG = `array::compact(string::split(slug.current, "/"))[-1]`;
const FIELDS = `"slug": ${SLUG}, title, excerpt, tags, titleAr, excerptAr, tagsAr, author, publishedAt, image,
  "text": pt::text(body), "textAr": pt::text(bodyAr)`;

const images = createImageUrlBuilder({ projectId, dataset });
export const imageUrl = (src: SanityImageSource, width: number) => images.image(src).width(width).auto("format").url();

/** "8 mins read" / "8 دقائق قراءة", at about 200 words a minute. */
function readTime(lang: UiLang, text: string) {
  const n = Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
  if (lang === "en") return `${n} ${n === 1 ? "min" : "mins"} read`;
  return `${n} ${new Intl.PluralRules("ar").select(n) === "few" ? "دقائق" : "دقيقة"} قراءة`;
}

function toPost(r: Raw, lang: UiLang): Post {
  const ar = lang === "ar";
  const arBody = ar && !!r.bodyAr?.length;
  return {
    slug: r.slug,
    title: (ar && r.titleAr) || r.title,
    excerpt: (ar && r.excerptAr) || r.excerpt,
    tags: (ar && r.tagsAr?.length ? r.tagsAr : r.tags) ?? [],
    author: r.author,
    // Latin digits, as on the rest of the site: "15 سبتمبر 2026"
    date: new Intl.DateTimeFormat(ar ? "ar-u-nu-latn" : "en-US", { day: "numeric", month: "long", year: "numeric" }).format(new Date(r.publishedAt)),
    readTime: readTime(lang, (arBody ? r.textAr : r.text) ?? ""),
    image: imageUrl(r.image, 1200),
    body: (arBody ? r.bodyAr : r.body) ?? [],
    englishBody: ar && !arBody,
  };
}

/** Every published post, newest first. */
export async function getPosts(lang: UiLang): Promise<Post[]> {
  const rows = await client.fetch<Raw[]>(
    `*[_type == "post" && defined(slug.current)] | order(publishedAt desc) { ${FIELDS} }`, {}, { next: { revalidate: REVALIDATE, tags: [POST_TAG] } });
  return rows.map((r) => toPost(r, lang));
}

/** One published post with its article, or null. */
export async function getPost(lang: UiLang, slug: string): Promise<Post | null> {
  const r = await client.fetch<Raw | null>(
    `*[_type == "post" && ${SLUG} == $slug][0] { ${FIELDS}, body, bodyAr }`, { slug }, { next: { revalidate: REVALIDATE, tags: [POST_TAG] } });
  return r ? toPost(r, lang) : null;
}

/** Every post's address, for building the pages ahead of time. */
export const getSlugs = () =>
  client.fetch<string[]>(`*[_type == "post" && defined(slug.current)]{ "s": ${SLUG} }.s`, {}, { next: { revalidate: REVALIDATE, tags: [POST_TAG] } });
