import type { CSSProperties } from "react";
import { benchData } from "@/lib/bench";
import type { UiLang } from "@/lib/i18n";
import { BENCH, localePath } from "@/lib/locale";
import type { Manifest } from "@/lib/types";
import { lbHref } from "./BenchChrome";
import { Gallery } from "./BenchHome";
import BenchPage from "./BenchPage";
import { COPY } from "./copy";

const fmt = (v: number) => v.toLocaleString("en-US");

/** The dataset page (/dataset): every benchmark page in the ProvidusBench look, with the gallery's filters and pop-up.
 * The ProvidusBench page shows the first rows of the same gallery and links here for more. */
export default function DatasetHome({ manifest, lang = "en" }: { manifest: Manifest; lang?: UiLang }) {
  const c = COPY[lang];
  const { pages, categories } = benchData(manifest, lang);
  const count = (f: (p: (typeof pages)[number]) => boolean) => pages.filter(f).length;
  // the corpus at a glance, counted from the page list: [ pages, categories, AR+EN, EN, PDF, scanned ]
  const stats = [pages.length, categories.length, count((p) => p[3] === 0), count((p) => p[3] === 1), count((p) => p[4] === 0), count((p) => p[4] === 1)];

  return (
    <BenchPage lang={lang} manifest={manifest} other={localePath(lang === "en" ? "ar" : "en", "/dataset")}>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="label" style={{ marginBottom: "18px" }}>
              <a href={BENCH[lang]}>ProvidusBench</a><span aria-hidden="true">/</span><span>{c.dsPage.title}</span>
            </p>
            <h1 className="display hero__h">{c.ds.h2[0]}<br />{c.ds.h2[1]}</h1>
          </div>
          <div className="hero__side">
            <p className="hero__lede" style={{ marginTop: 0 }}>{c.dsPage.lede}</p>
            <div className="hero__ctas">
              <a className="btn" href={lbHref(lang)}><span className="btn__sq" aria-hidden="true"></span>{c.hero.cta}</a>
              <a className="btn--ghost" href={`${BENCH[lang]}#methodology`}>
                <svg width="12" height="14" viewBox="0 0 12 14" aria-hidden="true"><path d="M1 1l10 6-10 6z" fill="none" stroke="currentColor" strokeWidth="1.4"/></svg>
                {c.metrics.rules}</a>
            </div>
          </div>
        </div>
      </section>

      <section className="container" aria-label={c.dsPage.title}>
        <div className="snapshot">
          {stats.map((v, i) => (
            <div key={c.dsPage.stats[i]} className="snapshot__cell rv" style={{ "--d": String(i) } as CSSProperties}>
              <div className="snapshot__num" dir="ltr">{fmt(v)}</div><div className="snapshot__label">{c.dsPage.stats[i]}</div>
            </div>
          ))}
        </div>
      </section>

      <section className="section container" id="dataset" aria-label={c.ds.label} style={{ paddingTop: "var(--space-6)" }}>
        <Gallery c={c} step={48} />
      </section>
    </BenchPage>
  );
}
