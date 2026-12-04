import type { UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import type { BenchCopy } from "./copy";
import LangSwitch from "./LangSwitch";
import { blogs, caseStudies } from "./articles";
import { CONTACT_FORM, LANDING } from "./landingCopy";
import { CASES } from "./useCases";
import { CONNECTORS, INT_COPY, WF_COPY, WORKFLOWS } from "./workflowData";
import "./bench.css";

export { geist, geistMono } from "./fonts";

/** `at` is where the homepage's sections are: "" on the homepage itself, its address ("/" or "/ar") anywhere else. */
interface Props {
  c: BenchCopy;
  at: string;
}

/** Every "Leaderboard" link opens the board on the leaderboard page. */
export const lbHref = (lang: UiLang) => `${localePath(lang, "/leaderboard")}#board`;

const br = (s: string) => <><span className="br">&lt;</span>{s}<span className="br">&gt;</span></>;
const Caret = () => <svg className="nav__caret" width="8" height="8" viewBox="0 0 8 8" aria-hidden="true"><path d="M1 2.5 4 5.5 7 2.5" fill="none" stroke="currentColor" strokeWidth="1.3"/></svg>;

/** Opens under the Industries tab on hover or keyboard focus: each industry with its use cases. */
function IndustriesMenu({ c }: { c: BenchCopy }) {
  const lang = c.lang;
  const w = WF_COPY[lang].hub;
  return (
    <div className="nav__drop">
      <div className="nav__drop-grid">
        {WORKFLOWS.map((f) => {
          const cases = CASES[f.slug] ?? [];
          const base = localePath(lang, `/industries/${f.slug}`);
          return (
            <div key={f.slug} className="nav__drop-col">
              <a className="nav__drop-head" href={base}>
                {cases[0] && <img src={`/showcase/${cases[0].page}/thumb.jpg`} alt="" width="56" height="72" loading="lazy" />}
                <b>{f[lang].name}</b>
              </a>
              <ul>{cases.map((uc, i) => <li key={uc.page}><a href={`${base}#uc-${i + 1}`}>{uc[lang].name}</a></li>)}</ul>
            </div>
          );
        })}
      </div>
      <a className="nav__drop-foot" href={localePath(lang, "/industries")}><span>{w.label}</span><span aria-hidden="true">→</span></a>
    </div>
  );
}

/** Opens under the Integrations tab: every connector by group, with its logo. */
function IntegrationsMenu({ c }: { c: BenchCopy }) {
  const lang = c.lang;
  const t = INT_COPY[lang];
  const href = localePath(lang, "/integrations");
  return (
    <div className="nav__drop">
      <div className="nav__drop-grid">
        {CONNECTORS.map((g) => (
          <div key={g.group.en} className="nav__drop-col">
            <span className="nav__drop-label">{g.group[lang]}</span>
            <ul>
              {g.items.map(([name, logo]) => (
                <li key={name}><a href={href} dir="ltr"><img src={`/integrations/${logo}.svg`} alt="" width="18" height="18" loading="lazy" />{name}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <a className="nav__drop-foot" href={href}><span>{t.label} · {t.soon}</span><span aria-hidden="true">→</span></a>
    </div>
  );
}

type Current = "leaderboard" | "industries" | "integrations" | "pricing" | "case-studies" | "blogs";

/** Opens under the Providus tab: pricing, the case studies and the blog posts. */
function ProvidusMenu({ c }: { c: BenchCopy }) {
  const lang = c.lang;
  const l = LANDING[lang];
  const f = c.footer;
  const pricing = localePath(lang, "/pricing");
  const title = (key: string, en: string) => l.articles[key]?.title ?? en;
  return (
    <div className="nav__drop">
      <div className="nav__drop-grid nav__drop-grid--3">
        <div className="nav__drop-col">
          <a className="nav__drop-head" href={pricing}><span className="nav__drop-price" dir="ltr">{l.pricing.plans[0].price}</span><b>{f.pricing}</b></a>
          <ul>{l.pricing.plans.map((p) => <li key={p.id}><a href={pricing}>{p.name} · {p.price} {p.priceNote}</a></li>)}</ul>
        </div>
        <div className="nav__drop-col">
          <a className="nav__drop-head" href={localePath(lang, "/case-studies")}><img src={caseStudies[0].heroImage} alt="" width="240" height="86" loading="lazy" /><b>{f.caseStudies}</b></a>
          <ul>{caseStudies.map((s) => <li key={s.slug}><a href={localePath(lang, `/case-studies/${s.slug}`)}>{title(s.slug, s.title)}</a></li>)}</ul>
        </div>
        <div className="nav__drop-col">
          <a className="nav__drop-head" href={localePath(lang, "/blogs")}><img src={blogs[0].image} alt="" width="240" height="86" loading="lazy" /><b>{f.blog}</b></a>
          <ul>{blogs.map((b) => <li key={b.id}><a href={localePath(lang, `/blogs/${b.id}`)}>{title(b.id, b.title)}</a></li>)}</ul>
        </div>
      </div>
      <a className="nav__drop-foot" href={CONTACT_FORM} target="_blank" rel="noopener"><span>{f.talk}</span><span aria-hidden="true">→</span></a>
    </div>
  );
}

/** The design's sticky tab bar: the ProvidusBench logo (home), the tabs, then the language toggle and Try DocAI.
 * Its current tab is set by the homepage's script as you scroll. `other` is this page in the other language; the other
 * homepage when not given. */
export function BenchNav({ c, at, other, current }: Props & { other?: string; current?: Current }) {
  const n = c.nav;
  const s = `${at}#`;
  const [en, ar] = n.langs;
  const otherLink = <LangSwitch href={other ?? n.other.href} lang={n.other.lang} label={c.lang === "en" ? ar : en} />;
  return (
    <header className="nav">
      <div className="container nav__inner">
        <a className="nav__logo" href={`${s}top`} aria-label={c.band.homeAria} dir="ltr">
          <img src="/brand/logo-color.png" alt="" width="725" height="849" /><span>ProvidusBench</span>
        </a>
        <nav className="nav__tabs" aria-label={n.primary}>
          <a href={lbHref(c.lang)} {...(current === "leaderboard" ? { "aria-current": "true" as const } : { "data-nav": "leaderboard" })}>{br(n.leaderboard)}</a>
          <div className="nav__menu">
            <a href={localePath(c.lang, "/industries")} aria-current={current === "industries" ? "true" : undefined}>{br(n.industries)}<Caret /></a>
            <IndustriesMenu c={c} />
          </div>
          <a href={`${s}dataset`} data-nav="dataset" className="hide-sm">{br(n.dataset)}</a>
          <div className="nav__menu nav__menu--end hide-sm">
            <a href={localePath(c.lang, "/integrations")} aria-current={current === "integrations" ? "true" : undefined}>{br(n.integrations)}<Caret /></a>
            <IntegrationsMenu c={c} />
          </div>
          <div className="nav__menu nav__menu--end hide-sm">
            <a href={localePath(c.lang, "/pricing")} aria-current={current && ["pricing", "case-studies", "blogs"].includes(current) ? "true" : undefined}><span dir="ltr">{br("ProvidusAI")}</span><Caret /></a>
            <ProvidusMenu c={c} />
          </div>
          <a href="https://docs.providus.ai/introduction" className="hide-sm" target="_blank" rel="noopener">{n.docs}</a>
        </nav>
        <div className="nav__lang" role="group" aria-label={n.langAria}>
          {c.lang === "en" ? <><span aria-current="true" lang="en">{en}</span>{otherLink}</> : <>{otherLink}<span aria-current="true" lang="ar">{ar}</span></>}
        </div>
        <a className="nav__cta" href="https://platform.providus.ai/" target="_blank" rel="noopener">
          <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.4"/></svg>
          <span>{n.try}</span>
        </a>
      </div>
    </header>
  );
}

export function BenchFooter({ c, at }: Props) {
  const f = c.footer;
  const s = `${at}#`;
  return (
    <footer className="container">
      <div className="foot">
        <div>
          <p className="foot__lede">{f.lede}</p>
          <div className="wordmark" dir="ltr"><img className="wordmark__mark" src="/brand/logo-color.png" alt="" width="725" height="849" />ProvidusBench</div>
        </div>
        <div>
          <h4>{f.benchmark}</h4>
          <ul>
            <li><a href={lbHref(c.lang)}>{c.nav.leaderboard}</a></li>
            <li><a href={`${s}metrics`}>{c.nav.metrics}</a></li>
            <li><a href={`${s}categories`}>{c.nav.categories}</a></li>
            <li><a href={`${s}methodology`}>{c.nav.methodology}</a></li>
            <li><a href={`${s}dataset`}>{c.nav.dataset}</a></li>
            <li><a href={localePath(c.lang, "/industries")}>{c.nav.industries}</a></li>
            <li><a href={localePath(c.lang, "/integrations")}>{c.nav.integrations}</a></li>
          </ul>
        </div>
        <div>
          <h4>{f.providus}</h4>
          <ul>
            <li><a href={localePath(c.lang, "/pricing")}>{f.pricing}</a></li>
            <li><a href={localePath(c.lang, "/case-studies")}>{f.caseStudies}</a></li>
            <li><a href={localePath(c.lang, "/blogs")}>{f.blog}</a></li>
            <li><a href="https://docs.providus.ai/introduction" target="_blank" rel="noopener">{f.docs} ↗</a></li>
            <li><a href="https://platform.providus.ai/" target="_blank" rel="noopener">{f.try} ↗</a></li>
            <li><a href="https://providus.ai/#cta-contact" target="_blank" rel="noopener">{f.talk} ↗</a></li>
          </ul>
        </div>
      </div>
      <div className="legal"><span dir="ltr">© 2026 Providus · ProvidusBench</span><span>{f.note}</span></div>
    </footer>
  );
}
