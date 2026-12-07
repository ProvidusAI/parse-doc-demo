import { Archivo } from "next/font/google";
import type { UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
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
const Chev = () => (
  <span className="nav__chev" aria-hidden="true">
    <img src={`${A}/chevron.svg`} alt="" width="9" height="9" />
  </span>
);

/** The ProvidusAI nav: Benchmarks · Industries · Pricing · Resources (Datasets, Docs), the language toggle and
 * Request demo. Needs a `.pai` ancestor for its styles and PaiMotion for its menus. `at` is the ProvidusAI homepage's
 * address ("" on that page itself); `other` is this page in the other language; `current` marks the tab you're on. */
export default function PaiNav({ lang, at, other, current }: { lang: UiLang; at: string; other: string; current?: "benchmarks" | "pricing" }) {
  const n = PAI[lang].nav;
  const industries = [
    ...WORKFLOWS.map((f) => ({ name: f[lang].name, href: localePath(lang, `/industries/${f.slug}`) })),
    { name: n.allIndustries, href: localePath(lang, "/industries") },
  ];
  const resources = [
    { name: n.datasets, href: `${localePath(lang, "/")}#dataset` },
    { name: n.docs, href: DOCS },
  ];
  const links = [
    { name: n.benchmarks, href: localePath(lang, "/"), on: current === "benchmarks" },
    { name: n.pricing, href: localePath(lang, "/pricing"), on: current === "pricing" },
  ];
  const item = (l: { name: string; href: string; on: boolean }, cls?: string) => (
    <a className={cls} href={l.href} aria-current={l.on ? "page" : undefined}>{l.name}</a>
  );
  const list = (items: { name: string; href: string }[]) => <ul>{items.map((m) => <li key={m.href}><a href={m.href}>{m.name}</a></li>)}</ul>;
  const drop = (id: string, label: string, items: { name: string; href: string }[]) => (
    <li className="nav__drop">
      <button className="nav__trig" type="button" aria-expanded="false" aria-controls={id}>{label}<Chev /></button>
      <div className="nav__menu" id={id}>{list(items)}</div>
    </li>
  );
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
              {drop("menu-industries", n.industries, industries)}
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
