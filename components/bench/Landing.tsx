// /case-studies, /blogs and /pricing, ported from providus.ai (DocAI repo, apps/docai-landing-web) into this site's
// look. Words live in landingCopy.ts and articles.ts; this file only lays them out.
import { marked } from "marked";
import type { CSSProperties } from "react";
import type { UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import { blogs, caseStudies, type Blog, type CaseStudy } from "./articles";
import { CONTACT_EMAIL, DOCS_URL, LANDING, type Cell } from "./landingCopy";
import { Head } from "./Workflows";

const arrow = <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.4"/></svg>;
const num = (i: number) => String(i + 1).padStart(3, "0");

/** One listed article, case study or post, in either language. */
interface Entry { key: string; href: string; image: string; title: string; excerpt: string; tags: string[]; meta: string[] }

function entries(lang: UiLang, kind: "case" | "blog"): Entry[] {
  const tr = LANDING[lang].articles;
  const list: (CaseStudy | Blog)[] = kind === "case" ? caseStudies : blogs;
  return list.map((a) => {
    const key = "slug" in a ? a.slug : a.id;
    const t = tr[key];
    const author = a.author;
    return {
      key,
      href: localePath(lang, kind === "case" ? `/case-studies/${key}` : `/blogs/${key}`),
      image: "heroImage" in a ? a.heroImage : a.image,
      title: t?.title ?? a.title,
      excerpt: t?.excerpt ?? a.excerpt,
      tags: t?.tags ?? ("tags" in a ? a.tags : a.categories),
      meta: [author, t?.date ?? a.date, t?.readTime ?? a.readTime],
    };
  });
}

/** The listing pages' hero: label, two-line title, lede and two actions. */
function Hero({ label, title, lede, cta, docs }: { label: string; title: string[]; lede: string; cta: string; docs: string }) {
  return (
    <section className="hero">
      <div className="container hero__grid">
        <div>
          <p className="label" style={{ marginBottom: "18px" }}><span>{label}</span></p>
          <h1 className="display wf-display">{title[0]}<br />{title[1]}</h1>
        </div>
        <div className="hero__side">
          <p className="hero__lede">{lede}</p>
          <div className="hero__ctas">
            <a className="btn" href="#list"><span className="btn__sq" aria-hidden="true"></span>{cta}</a>
            <a className="btn--ghost" href={DOCS_URL} target="_blank" rel="noopener">{arrow}{docs}</a>
          </div>
        </div>
      </div>
    </section>
  );
}

function Listing({ lang, kind }: { lang: UiLang; kind: "case" | "blog" }) {
  const c = LANDING[lang].hub;
  const h = kind === "case" ? c.caseStudies : c.blogs;
  return (
    <>
      <Hero label={h.label} title={h.title} lede={h.lede} cta={h.cta} docs={c.docs} />
      <section className="section container" id="list">
        <Head n={1} of={1} label={h.list} h={h.listH} sub={h.listSub} />
        <ul className="lp-list">
          {entries(lang, kind).map((e, i) => (
            <li key={e.key}>
              <a className="lp-card rv" href={e.href} style={{ "--d": String(i) } as CSSProperties}>
                <span className="lp-card__img"><img src={e.image} alt="" loading="lazy" /></span>
                <span className="lp-card__body">
                  <span className="doc__tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</span>
                  <h3>{e.title}</h3>
                  <p>{e.excerpt}</p>
                  <span className="lp-card__meta">{e.meta.join(" · ")}</span>
                  <span className="doc__foot"><span><i>//</i> {num(i)}</span><span className="doc__view">{c.read} {arrow}</span></span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

export const CaseStudies = ({ lang }: { lang: UiLang }) => <Listing lang={lang} kind="case" />;
export const Blogs = ({ lang }: { lang: UiLang }) => <Listing lang={lang} kind="blog" />;

/** A case study or post: header in the page's language, the author's markdown as written (English). */
export function Article({ lang, kind, id }: { lang: UiLang; kind: "case" | "blog"; id: string }) {
  const a = LANDING[lang].article;
  const e = entries(lang, kind).find((x) => x.key === id)!;
  const study = kind === "case" ? caseStudies.find((s) => s.slug === id) : undefined;
  const body = (study ?? blogs.find((b) => b.id === id))!.content ?? "";
  const [author, date, readTime] = e.meta;
  const back = kind === "case" ? [localePath(lang, "/case-studies"), a.allCases] : [localePath(lang, "/blogs"), a.allBlogs];
  return (
    <article className="container lp-article">
      <header className="lp-article__head">
        <a className="lp-back" href={back[0]}><span aria-hidden="true">←</span> {back[1]}</a>
        <span className="doc__tags">{e.tags.map((t) => <span key={t}>{t}</span>)}</span>
        <h1 className="h2">{e.title}</h1>
        <p className="lp-article__by">
          {study ? <>{a.guideBy} <a href={study.authorUrl} target="_blank" rel="noopener noreferrer" dir="ltr">{author}</a></> : <>{a.by} <span dir="ltr">{author}</span></>}
        </p>
        <p className="lp-card__meta">
          {date} · {readTime}
          {study && <> · <a href={study.repoUrl} target="_blank" rel="noopener noreferrer">{a.code} ↗</a></>}
        </p>
        {a.englishOnly && <p className="illus lp-article__note">{a.englishOnly}</p>}
      </header>
      {/* our own static markdown (articles.ts), never user input */}
      <div className="lp-prose" lang="en" dir="ltr" dangerouslySetInnerHTML={{ __html: marked.parse(body, { async: false }) }} />
      <footer className="lp-article__foot"><a className="btn--ghost" href={back[0]}><span aria-hidden="true">←</span>{back[1]}</a></footer>
    </article>
  );
}

function Mark({ v, yes, no }: { v: Cell; yes: string; no: string }) {
  if (v === true) return <span className="lp-yes" role="img" aria-label={yes}>✓</span>;
  if (v === false) return <span className="lp-no" role="img" aria-label={no}>–</span>;
  return <span>{v}</span>;
}

export function Pricing({ lang }: { lang: UiLang }) {
  const p = LANDING[lang].pricing;
  const [payg, ent] = p.plans;
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="label" style={{ marginBottom: "18px" }}><span>{p.hero.eyebrow}</span></p>
            <h1 className="display wf-display">{p.hero.title}</h1>
          </div>
          <div className="hero__side">
            <p className="hero__lede">{p.hero.lead}</p>
            <p className="lp-custom">{p.hero.custom} <a href={`mailto:${CONTACT_EMAIL}`} dir="ltr">{CONTACT_EMAIL}</a></p>
          </div>
        </div>
      </section>

      <section className="container lp-plans">
        {p.plans.map((plan) => (
          <div key={plan.id} className={`lp-plan rv${plan.featured ? " lp-plan--on" : ""}`}>
            <h2 className="lp-plan__name">{plan.name}</h2>
            <p className="lp-plan__price"><b>{plan.price}</b> <span>{plan.priceNote}</span></p>
            <p className="lp-plan__sum">{plan.summary}</p>
            <ul className="lp-plan__list">{plan.features.map((f) => <li key={f}>{f}</li>)}</ul>
            <a className={plan.featured ? "btn" : "btn--ghost"} href={plan.cta.href} {...(plan.cta.href.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })}>
              {plan.featured ? <span className="btn__sq" aria-hidden="true"></span> : arrow}{plan.cta.label}
            </a>
          </div>
        ))}
        <div className="lp-cost rv">
          <div>
            <h2 className="lp-plan__name">{p.examples.eyebrow}</h2>
            <p className="lp-plan__sum">{p.examples.note}</p>
          </div>
          <dl>{p.examples.rows.map(([k, v]) => <div key={k}><dt>{k}</dt><dd dir="ltr">{v}</dd></div>)}</dl>
        </div>
      </section>

      <section className="section container" id="compare">
        <Head n={1} of={2} label={p.compare} h={p.compareH} sub={p.compareSub} />
        <div className="lb">
          <div className="lb__scroll" tabIndex={0} aria-label={p.compare}>
            <table className="lp-compare">
              <thead>
                <tr><th scope="col">{p.feature}</th><th scope="col" className="num">{payg.name}</th><th scope="col" className="num">{ent.name}</th></tr>
              </thead>
              {p.comparison.map((g) => (
                <tbody key={g.title}>
                  <tr className="lp-compare__group"><th scope="colgroup" colSpan={3}>{g.title}</th></tr>
                  {g.rows.map(([label, a, b]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td className="num"><Mark v={a} yes={p.included} no={p.notIncluded} /></td>
                      <td className="num"><Mark v={b} yes={p.included} no={p.notIncluded} /></td>
                    </tr>
                  ))}
                </tbody>
              ))}
            </table>
          </div>
        </div>
      </section>

      <section className="section container" id="questions">
        <Head n={2} of={2} label={p.questionsH} h={p.questionsTitle} sub={p.questionsSub} />
        <dl className="lp-faq">
          {p.questions.map(([q, ans]) => <div key={q}><dt>{q}</dt><dd>{ans}</dd></div>)}
        </dl>
        <nav className="lp-links" aria-label={p.links.title}>
          <span>{p.links.title}</span>
          {p.links.items.map(([l, href]) => (
            // an item without an address shows as a plain chip, not a link
            !href ? <a key={l} className="chip">{l}</a>
              : <a key={l} className="chip" href={href.startsWith("/") ? localePath(lang, href) : href} {...(href.startsWith("/") ? {} : { target: "_blank", rel: "noopener" })}>{l}</a>
          ))}
        </nav>
      </section>
    </>
  );
}
