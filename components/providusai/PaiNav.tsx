import { Archivo } from "next/font/google";
import type { UiLang } from "@/lib/i18n";
import { BENCH, HOME, localePath } from "@/lib/locale";
import LangSwitch from "../bench/LangSwitch";
import { WORKFLOWS } from "../bench/workflowData";
import { geist, geistMono } from "../bench/fonts";
import { PAI } from "./copy";
import PaiMotion from "./PaiMotion";
import "./providusai.css";

// the "AI" beside the providus wordmark is set in Archivo SemiBold, as designed
export const archivo = Archivo({ subsets: ["latin"], weight: ["600"], variable: "--font-archivo" });
export const paiFonts = `${geist.variable} ${geistMono.variable} ${archivo.variable}`;

export const A = "/providus-ai";
export const DOCS = "https://docs.providus.ai/introduction";

export const Sq = () => <span className="btn__sq" aria-hidden="true"></span>;
/** The ↗ beside a link that opens another site in a new tab. */
export const Out = () => <img className="out" src={`${A}/arrow-out.svg`} alt="" width="10" height="10" />;
const Chev = () => (
  <span className="nav__chev" aria-hidden="true">
    <img src={`${A}/chevron.svg`} alt="" width="9" height="9" />
  </span>
);

/** The ProvidusAI nav: Benchmarks · Industries · Pricing · Resources (Datasets, Docs), the language toggle and
 * Request demo. Needs a `.pai` ancestor for its styles and PaiMotion for its menus. `at` is the ProvidusAI homepage's
 * address ("" on that page itself); `other` is this page in the other language; `current` marks the tab you're on. */
export default function PaiNav({ lang, at, other, current }: { lang: UiLang; at: string; other: string; current?: "benchmarks" | "industries" | "pricing" }) {
  const n = PAI[lang].nav;
  const industries = [
    ...WORKFLOWS.map((f) => ({ name: f[lang].name, href: localePath(lang, `/industries/${f.slug}`) })),
    { name: n.allIndustries, href: localePath(lang, "/industries") },
  ];
  const resources = [
    { name: n.datasets, href: localePath(lang, "/dataset") },
    { name: n.docs, href: DOCS, out: true },
  ];
  const links = [
    { name: n.benchmarks, href: BENCH[lang], on: current === "benchmarks" },
    { name: n.pricing, href: localePath(lang, "/pricing"), on: current === "pricing" },
  ];
  const item = (l: { name: string; href: string; on: boolean }, cls?: string) => (
    <a className={cls} href={l.href} aria-current={l.on ? "page" : undefined}>{l.name}</a>
  );
  type Item = { name: string; href: string; out?: boolean };
  const list = (items: Item[]) => (
    <ul>{items.map((m) => <li key={m.href}>{m.out
      ? <a href={m.href} target="_blank" rel="noopener">{m.name} <Out /></a>
      : <a href={m.href}>{m.name}</a>}</li>)}</ul>
  );
  // `on`: you're on one of the menu's pages, so its trigger is highlighted like the current tab. With `href` the
  // trigger is a link there (pointing or tabbing to it still opens the menu); without, a button that opens the menu.
  const drop = (id: string, label: string, items: Item[], on?: boolean, href?: string) => {
    const cls = `nav__trig${on ? " is-current" : ""}`;
    return (
    <li className="nav__drop">
      {href
        ? <a className={cls} href={href} aria-expanded="false" aria-controls={id}>{label}<Chev /></a>
        : <button className={cls} type="button" aria-expanded="false" aria-controls={id}>{label}<Chev /></button>}
      <div className="nav__menu" id={id}>{list(items)}</div>
    </li>
    );
  };
  const own = lang === "en" ? <span aria-current="true">EN</span> : <span aria-current="true" lang="ar">عربي</span>;
  const swap = lang === "en" ? <LangSwitch href={other} lang="ar" label="عربي" /> : <LangSwitch href={other} lang="en" label="EN" />;
  const Lang = () => <div className="nav__lang" role="group" aria-label={n.lang}>{lang === "en" ? <>{own}{swap}</> : <>{swap}{own}</>}</div>;

  return (
    <header className="nav">
      <div className="container">
        <div className="nav__bar">
          <a className="nav__logo" href={`${at}#top`} aria-label={n.home} dir="ltr">
            <img className="nav__mark" src={`${A}/logo-white.png`} alt="" width="93" height="22" />
            <img className="nav__div" src={`${A}/nav-divider.svg`} alt="" width="23.6734" height="0.818768" />
            <span>AI</span>
          </a>
          <nav aria-label={n.primary} className="nav__links-wrap">
            <ul className="nav__links">
              <li>{item(links[0], "nav__link")}</li>
              {drop("menu-industries", n.industries, industries, current === "industries", localePath(lang, "/industries"))}
              <li>{item(links[1], "nav__link")}</li>
              {drop("menu-resources", n.resources, resources)}
            </ul>
          </nav>
          <div className="nav__end">
            <Lang />
            <a className="btn btn--sm" href={`${at}#contact`}><Sq />{n.demo}</a>
            <button className="nav__burger" type="button" aria-expanded="false" aria-controls="nav-panel" aria-label={n.menu}>
              <svg className="bars" viewBox="0 0 18 18" aria-hidden="true"><path d="M2 5h14M2 9h14M2 13h14" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
              <svg className="x" viewBox="0 0 18 18" aria-hidden="true"><path d="M4 4l10 10M14 4 4 14" fill="none" stroke="currentColor" strokeWidth="1.4" /></svg>
            </button>
          </div>
        </div>
        <div className="nav__panel" id="nav-panel" hidden>
          <ul>{links.map((l) => <li key={l.href}>{item(l)}</li>)}</ul>
          <p className="nav__group">{n.industries}</p>
          {list(industries)}
          <p className="nav__group">{n.resources}</p>
          {list(resources)}
          <Lang />
        </div>
      </div>
    </header>
  );
}

/** The nav on its own, for the site's other pages: its .pai scope, fonts and menu script. The nav floats, so the bar
 * keeps its height free above the page, unless `overlay` (the ProvidusBench homepage's dark band runs under it). */
export function PaiNavBar({ overlay, ...props }: React.ComponentProps<typeof PaiNav> & { overlay?: boolean }) {
  return (
    <div className={`pai pai-bar${overlay ? "" : " pai-bar--space"} ${paiFonts}`} lang={props.lang} dir={PAI[props.lang].dir}>
      <PaiNav {...props} />
      <PaiMotion />
    </div>
  );
}

/** The ProvidusAI footer, on every page of the site. `at` is the ProvidusAI homepage's address ("" on that page). */
export function PaiFooter({ lang, at }: { lang: UiLang; at: string }) {
  const c = PAI[lang];
  const n = c.nav;
  return (
    <footer className="container">
      <div className="foot">
        <div>
          <p className="foot__lede">{c.foot.lede}</p>
          <div className="wordmark" dir="ltr" role="img" aria-label="ProvidusAI">
            <img className="wordmark__mark" src={`${A}/foot-wordmark.png`} alt="" width="313.837" height="84.56" />
            <img className="wordmark__div" src={`${A}/foot-divider.svg`} alt="" width="2.67885" height="70.412" />
            <img className="wordmark__ai" src={`${A}/foot-ai.svg`} alt="" width="51.0334" height="38.4715" />
          </div>
        </div>
        <div>
          <h4>{c.foot.platform}</h4>
          <ul>
            {c.modules.map(([name]) => <li key={name}><a href={`${at}#how`}>{name}</a></li>)}
            <li><a href={localePath(lang, "/industries")}>{n.industries}</a></li>
            <li><a href={`${at}#compare`}>{c.foot.compare}</a></li>
            <li><a href={BENCH[lang]}>{n.benchmark}</a></li>
          </ul>
        </div>
        <div>
          <h4>{c.foot.providus}</h4>
          <ul>
            <li><a href={localePath(lang, "/pricing")}>{n.pricing}</a></li>
            <li><a href={localePath(lang, "/case-studies")}>{n.caseStudies}</a></li>
            <li><a href={localePath(lang, "/blogs")}>{c.foot.blog}</a></li>
            <li><a href={DOCS} target="_blank" rel="noopener">{n.docs} <Out /></a></li>
            <li><a href="https://platform.providus.ai/" target="_blank" rel="noopener">{c.foot.tryDocai} <Out /></a></li>
            <li><a href={`${at}#contact`}>{c.foot.talk} <Out /></a></li>
          </ul>
        </div>
      </div>
      <div className="legal"><span dir="ltr">{c.foot.copyright}</span><span>{c.foot.note}</span></div>
    </footer>
  );
}

/** The footer on its own, for the site's other pages, in its .pai scope and fonts. */
export function PaiFooterBar({ lang }: { lang: UiLang }) {
  return (
    <div className={`pai ${paiFonts}`} lang={lang} dir={PAI[lang].dir}>
      <PaiFooter lang={lang} at={HOME[lang]} />
    </div>
  );
}
