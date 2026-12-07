import type { CSSProperties } from "react";
import type { UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import PaiMotion from "./PaiMotion";
import PaiNav, { A, DOCS, Sq, paiFonts } from "./PaiNav";
import { PAI, type Mark } from "./copy";
import "./providusai.css";


const CLIENTS: [string, string][] = [
  ["human-concern-uk", "Human Concern UK"],
  ["blueconnect", "BlueConnect Automotive"],
  ["evai", "Evai"],
  ["digital-data-cloud", "Digital Data Cloud"],
  ["al-mustafa", "Al Mustafa Welfare Trust"],
  ["read-foundation", "READ Foundation"],
  ["arab-health", "Arab Health"],
  ["finqalab", "finqalab"],
  ["pick-my-brain", "pick my brain"],
  ["vlektra", "VLEKTRA"],
  ["superfounder", "SuperFounder"],
  ["lowkel", "Lowkel Digital"],
  ["kistpay", "kistpay"],
  ["citizens-archive", "The Citizens Archive of Pakistan"],
  ["aga-khan", "The Aga Khan University Hospital"],
];

const d = (n: number) => ({ "--d": n }) as CSSProperties;
const i = (n: number) => ({ "--i": n }) as CSSProperties;
const Out = () => <img className="foot__out" src={`${A}/arrow-out.svg`} alt="" width="10" height="10" />;
const Corners = () => <path className="cn" d="M6 18V6h12M282 6h12v12M6 152v12h12M282 164h12v-12" />;
const Brk = () => (
  <>
    <span className="brk tl"></span><span className="brk tr"></span><span className="brk bl"></span><span className="brk br"></span>
  </>
);

function Verdict({ mark: [kind, text] }: { mark: Mark }) {
  return (
    <span className={`v v--${kind}`}>
      <i aria-hidden="true">
        {kind === "yes" ? (
          <svg viewBox="0 0 12 12"><path d="M2.5 6.2 5 8.6 9.5 3.6" fill="none" stroke="currentColor" strokeWidth="1.8" /></svg>
        ) : kind === "no" ? (
          <svg viewBox="0 0 12 12"><path d="M3.5 3.5l5 5M8.5 3.5l-5 5" fill="none" stroke="currentColor" strokeWidth="1.6" /></svg>
        ) : (
          "!"
        )}
      </i>
      {text}
    </span>
  );
}

/** The ProvidusAI homepage (Figma "Homepage - Providus AI"; behaviour from its HTML prototype), at /providus-ai and
 * /ar/providus-ai. Everything is scoped under .pai (providusai.css); PaiMotion starts the globe, typing line,
 * reveals, menus, tabs and form once the page is in the browser. `pages` / `cats` are the dataset's live counts. */
export default function ProvidusAiHome({ lang, pages, cats }: { lang: UiLang; pages: number; cats: number }) {
  const c = PAI[lang];
  const n = c.nav;
  const home = localePath(lang, "/");
  const fill = (s: string) => s.replace("{pages}", pages.toLocaleString("en-US")).replace("{cats}", String(cats));
  const modules = c.modules.map(([name, desc]) => ({ name, desc, href: "#how" }));
  const posts = [
    { href: localePath(lang, "/case-studies"), img: [1, 0] },
    { href: home, img: [3, 2] },
    { href: DOCS, img: [5, 4] },
  ];

  return (
    <div className={`pai js ${paiFonts}`} lang={lang} dir={c.dir}>
      {/* reveals start hidden (.js .rv); without scripting nothing would reveal them */}
      <noscript><style>{".pai.js .rv { opacity: 1; transform: none; }"}</style></noscript>
      <a className="skip-link" href="#main">{c.skip}</a>

      <PaiNav lang={lang} at="" other={lang === "en" ? `/ar${A}` : A} />

      <main id="main">
        {/* HERO */}
        <section className="hero" id="top" aria-labelledby="hero-h">
          <div className="container">
            <h1 id="hero-h" aria-label={c.hero.aria}>
              <span className="ln" aria-hidden="true">{c.hero.l1}</span>
              <span className="ln" aria-hidden="true">
                {c.hero.l2}
                <span className="type" data-type={JSON.stringify(c.hero.words)}>
                  <span data-type-text>{c.hero.words[0]}</span><span className="type__caret"></span>
                </span>
              </span>
            </h1>
            <p className="hero__lede">{c.hero.lede}</p>
            <a className="btn btn--hero" href="#contact"><Sq />{n.demo}<Sq /></a>
            <div className="globe" aria-hidden="true">
              <canvas data-globe></canvas>
            </div>
          </div>
        </section>

        {/* CLIENTS */}
        <section className="logos" aria-labelledby="logos-h">
          <div className="container">
            <span className="tag rv">{c.clients.tag}</span>
            <h2 className="h2" id="logos-h" data-scramble><span className="ln">{c.clients.title}</span></h2>
            <ul className="logos__grid rv" style={d(1)}>
              {CLIENTS.map(([file, name]) => <li key={file}><img src={`${A}/clients/${file}.png`} alt={name} decoding="async" /></li>)}
            </ul>
          </div>
        </section>

        {/* DARK: USE + WHY */}
        <section className="dark" aria-labelledby="uses-h">
          <div className="container">
            <div className="uses">
              <h2 id="uses-h" className="rv">{c.uses.title}</h2>
              <div className="uses__list" tabIndex={0} aria-label={c.uses.aria}>
                <ul className="uses__track" data-uses>
                  {c.uses.items.map((u) => <li key={u}>{u}</li>)}
                  {c.uses.items.map((u) => <li key={`${u}-2`} aria-hidden="true" className="uses__dup">{u}</li>)}
                </ul>
              </div>
            </div>

            <div className="tech" id="why">
              <span className="tag rv">{c.why.tag}</span>
              <h2 className="h2" data-scramble>{c.why.title.map((l) => <span className="ln" key={l}>{l}</span>)}</h2>
              <p className="sub rv">{c.why.sub}</p>
              <div className="cards">
                <article className="card rv" style={d(0)}>
                  <h3>{c.why.cards[0][0]}</h3>
                  <p>{c.why.cards[0][1]}</p>
                  <div className="ill" aria-hidden="true"><svg viewBox="0 0 300 170">
                    <Corners />
                    <rect className="pg" x="40" y="22" width="96" height="126" />
                    <rect className="tx" x="52" y="36" width="56" height="5" /><rect className="tx" x="52" y="50" width="72" height="4" /><rect className="tx" x="52" y="60" width="64" height="4" />
                    <rect className="tx" x="52" y="92" width="70" height="4" /><rect className="tx" x="52" y="102" width="50" height="4" /><rect className="tx" x="52" y="122" width="66" height="4" />
                    <rect className="acs pulse" x="48" y="71" width="80" height="14" />
                    <path className="flow" d="M128 78 H190" />
                    <rect className="acp" x="190" y="64" width="100" height="28" />
                    <text className="lbl lbl--ac" x="200" y="82">{c.ill.cite}</text>
                  </svg></div>
                </article>
                <article className="card rv" style={d(1)}>
                  <h3>{c.why.cards[1][0]}</h3>
                  <p>{c.why.cards[1][1]}</p>
                  <div className="ill" aria-hidden="true"><svg viewBox="0 0 300 170">
                    <Corners />
                    <text className="lbl" x="30" y="44">{c.ill.total}</text><path className="ln" d="M90 40H250" /><path className="ac" d="M90 40H244" /><text className="lbl lbl--ac" x="258" y="44">.98</text>
                    <text className="lbl" x="30" y="82">{c.ill.date}</text><path className="ln" d="M90 78H250" /><path className="ac" d="M90 78H236" /><text className="lbl lbl--ac" x="258" y="82">.95</text>
                    <text className="lbl" x="30" y="120">{c.ill.iban}</text><path className="ln" d="M90 116H250" /><path className="ln2" d="M90 116H188" strokeDasharray="3 3" /><text className="lbl" x="258" y="120">.61</text>
                    <rect className="acs pulse" x="88" y="132" width="104" height="20" /><text className="lbl lbl--ac" x="98" y="146">{c.ill.review}</text>
                  </svg></div>
                </article>
                <article className="card rv" style={d(2)}>
                  <h3>{c.why.cards[2][0]}</h3>
                  <p>{c.why.cards[2][1]}</p>
                  <div className="ill" aria-hidden="true"><svg viewBox="0 0 300 170">
                    <Corners />
                    <rect className="ln2" x="54" y="22" width="192" height="126" strokeDasharray="4 4" />
                    <text className="lbl" x="64" y="40">{c.ill.network}</text>
                    <path className="ln" d="M150 92 L94 66 M150 92 L206 66 M150 92 L94 124 M150 92 L206 124 M94 66 L94 124 M206 66 L206 124" />
                    <path className="flow" d="M150 92 L206 66" />
                    <rect className="pg" x="88" y="60" width="12" height="12" /><rect className="pg" x="200" y="60" width="12" height="12" />
                    <rect className="pg" x="88" y="118" width="12" height="12" /><rect className="pg" x="200" y="118" width="12" height="12" />
                    <rect className="acf" x="142" y="84" width="16" height="16" />
                    <path className="ln2" d="M246 92 H276" strokeDasharray="2 4" /><path className="ln2" d="M276 86 L288 98 M288 86 L276 98" />
                  </svg></div>
                </article>
              </div>
            </div>
          </div>
        </section>

        {/* FLOW */}
        <section className="flow" id="how" aria-labelledby="flow-h">
          <div className="container">
            <span className="tag rv">{c.flow.tag}</span>
            <div className="flow__head">
              <h2 className="flow__title" id="flow-h" aria-label={c.flow.aria}>
                <span className="ln rv" aria-hidden="true">{c.flow.l1}</span>
                <span className="ln ac rv" style={d(1)} aria-hidden="true">{c.flow.l2}</span>
              </h2>
              <p className="sub rv" style={d(3)}>{c.flow.sub}</p>
            </div>
            <div className="steps">
              <article className="fcard rv">
                <div className="fcard__top"><span className="tag">{c.flow.steps[0][0]}</span><span className="fcard__step" dir="ltr">01 / 03</span></div>
                <h3>{c.flow.steps[0][1]}</h3>
                <p>{c.flow.steps[0][2]}</p>
                <div className="ill" aria-hidden="true"><svg viewBox="0 0 460 250">
                  <g transform="matrix(.87 -.5 0 1 30 150)"><rect className="pg" width="70" height="96" /><rect className="tx" x="10" y="14" width="40" height="5" /><rect className="tx" x="10" y="26" width="50" height="4" /><rect className="tx" x="10" y="34" width="44" height="4" /></g>
                  <g transform="matrix(.87 -.5 0 1 100 112)"><rect className="acp" width="70" height="96" /><rect className="acf pulse" x="10" y="14" width="40" height="5" /><rect className="acf pulse" style={i(1)} x="10" y="26" width="50" height="4" /><rect className="acf pulse" style={i(2)} x="10" y="34" width="44" height="4" /><rect className="tx" x="10" y="52" width="50" height="4" /><rect className="tx" x="10" y="60" width="36" height="4" /></g>
                  {[[200, 170], [250, 145], [300, 120], [350, 95]].map(([x, y]) => (
                    <g key={x} transform={`matrix(.87 -.5 0 1 ${x} ${y})`}><rect className="pg" width="70" height="96" /><rect className="tx" x="10" y="14" width="40" height="5" /><rect className="tx" x="10" y="26" width="50" height="4" /></g>
                  ))}
                </svg></div>
              </article>
              <article className="fcard rv" style={d(1)}>
                <div className="fcard__top"><span className="tag">{c.flow.steps[1][0]}</span><span className="fcard__step" dir="ltr">02 / 03</span></div>
                <h3>{c.flow.steps[1][1]}</h3>
                <p>{c.flow.steps[1][2]}</p>
                <div className="ill" aria-hidden="true"><svg viewBox="0 0 460 250">
                  <rect className="pg" x="20" y="30" width="140" height="190" />
                  <rect className="tx" x="36" y="48" width="70" height="6" />
                  <rect className="tx" x="36" y="70" width="104" height="4" /><rect className="tx" x="36" y="80" width="90" height="4" />
                  <rect className="tx" x="36" y="130" width="96" height="4" /><rect className="tx" x="36" y="140" width="80" height="4" />
                  <rect className="tx" x="36" y="196" width="60" height="4" />
                  <rect className="acs pulse" x="30" y="94" width="96" height="22" />
                  <rect className="acs pulse" style={i(1)} x="30" y="154" width="64" height="20" />
                  <rect className="acs pulse" style={i(2)} x="90" y="188" width="60" height="18" />
                  <path className="flow" d="M126 105 C 190 105, 190 80, 238 80" />
                  <path className="flow" d="M94 164 C 180 164, 190 128, 238 128" />
                  <path className="flow" d="M150 197 C 200 197, 200 176, 238 176" />
                  <rect className="pg" x="238" y="50" width="206" height="156" />
                  <text className="lbl" x="252" y="70">{"{"}</text>
                  <text className="lbl lbl--ac lbl--raw" x="264" y="86">&quot;vendor&quot;: &quot;Al Noor&quot;,</text>
                  <text className="lbl lbl--raw" x="264" y="102">conf .97 · {c.ill.page}</text>
                  <text className="lbl lbl--ac lbl--raw" x="264" y="134">&quot;date&quot;: &quot;2026-03-14&quot;,</text>
                  <text className="lbl lbl--raw" x="264" y="150">conf .95 · {c.ill.page}</text>
                  <text className="lbl lbl--ac lbl--raw" x="264" y="182">&quot;total&quot;: 4820.00</text>
                  <text className="lbl" x="252" y="198">{"}"}</text>
                </svg></div>
              </article>
              <article className="fcard fcard--wide rv">
                <div className="fcard__top"><span className="tag">{c.flow.steps[2][0]}</span><span className="fcard__step" dir="ltr">03 / 03</span></div>
                <h3>{c.flow.steps[2][1]}</h3>
                <p>{c.flow.steps[2][2]}</p>
                <div className="ill ill--wide" aria-hidden="true"><svg viewBox="0 0 1000 300">
                  <g transform="matrix(.87 -.5 0 1 40 180)"><rect className="pg" width="64" height="88" /><rect className="tx" x="10" y="14" width="36" height="5" /><rect className="tx" x="10" y="26" width="44" height="4" /></g>
                  <g transform="matrix(.87 -.5 0 1 84 158)"><rect className="acp" width="64" height="88" /><rect className="acf" x="10" y="14" width="36" height="5" /><rect className="tx" x="10" y="26" width="44" height="4" /><rect className="tx" x="10" y="34" width="30" height="4" /></g>
                  <path className="ac" d="M150 160 H250" />
                  <circle cx="256" cy="160" r="6" className="acp" />
                  <path className="flow" d="M262 160 C 330 160, 330 96, 400 96" />
                  <path className="ln2" d="M262 160 C 330 160, 330 224, 400 224" />
                  <rect className="acp" x="400" y="78" width="168" height="36" rx="18" /><text className="lbl lbl--ac" x="484" y="100" textAnchor="middle">{c.ill.high}</text>
                  <rect className="pg" x="400" y="206" width="168" height="36" rx="18" /><text className="lbl" x="484" y="228" textAnchor="middle">{c.ill.low}</text>
                  <path className="flow" d="M568 96 H660" /><path className="ac" d="M652 90 L660 96 L652 102" />
                  <path className="ln2" d="M568 224 H660" /><path className="ln2" d="M652 218 L660 224 L652 230" />
                  <g data-plane="a"></g><g data-plane="b"></g>
                  <text className="lbl lbl--ac" x="820" y="36" textAnchor="middle">{c.ill.systems}</text>
                  <text className="lbl" x="820" y="292" textAnchor="middle">{c.ill.human}</text>
                </svg></div>
              </article>
            </div>
          </div>
        </section>

        {/* COMPARE */}
        <section className="dark compare" id="compare" aria-labelledby="compare-h">
          <div className="container">
            <span className="tag rv">{c.compare.tag}</span>
            <div className="compare__head">
              <h2 className="h2" id="compare-h" data-scramble>{c.compare.title.map((l) => <span className="ln" key={l}>{l}</span>)}</h2>
              <a className="btn btn--sm rv" href={`${localePath(lang, "/leaderboard")}#board`}><Sq />{c.compare.cta}</a>
            </div>
            <div className="cmp rv">
              <table>
                <thead>
                  <tr>
                    <th scope="col">{c.compare.head[0]}</th>
                    <th scope="col" className="is-us"><span className="cmp__brand"><img src="/brand/logo-color.png" alt="" width="12" height="14" />{c.compare.head[1]}</span></th>
                    <th scope="col">{c.compare.head[2]}</th>
                    <th scope="col">{c.compare.head[3]}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.compare.rows.map(([label, us, llm, idp]) => (
                    <tr key={label}>
                      <th scope="row">{label}</th>
                      <td className="is-us" data-label={c.compare.head[1]}><Verdict mark={us} /></td>
                      <td data-label={c.compare.head[2]}><Verdict mark={llm} /></td>
                      <td data-label={c.compare.head[3]}><Verdict mark={idp} /></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* LEARN MORE */}
        <section className="learn" aria-labelledby="learn-h">
          <div className="container">
            <div className="learn__head">
              <h2 className="h2" id="learn-h" data-scramble><span className="ln">{c.learn.title}</span></h2>
              <a className="btn btn--sm btn--line" href={DOCS}><Sq />{c.learn.cta}</a>
            </div>
            <div className="posts">
              {c.learn.posts.map(([tag, title], k) => (
                <a className="post rv" style={d(k)} href={posts[k].href} key={tag}>
                  <span className="post__media">
                    <span className="tag">{tag}</span>
                    <img alt="" loading="lazy" src={`${A}/learn/thumb-${posts[k].img[0]}.png`} />
                    <img alt="" loading="lazy" src={`${A}/learn/thumb-${posts[k].img[1]}.png`} />
                  </span>
                  <h3>{fill(title)}</h3>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* DEPLOY */}
        <section className="dark deploy" id="deploy" aria-labelledby="deploy-h">
          <div className="container">
            <span className="tag rv">{c.deploy.tag}</span>
            <h2 className="h2" id="deploy-h" data-scramble><span className="ln">{c.deploy.title}</span></h2>
            <div className="dep rv">
              <div className="dep__tabs" role="tablist" aria-label={c.deploy.tabs}>
                {c.deploy.options.map(([name], k) => (
                  <button className="dep__tab" type="button" role="tab" id={`dt-${k}`} aria-controls={`dp-${k}`} aria-selected={k === 0} tabIndex={k === 0 ? 0 : -1} key={name}>{name}</button>
                ))}
              </div>
              {c.deploy.options.map(([name, body], k) => (
                <div className="dep__panel" role="tabpanel" id={`dp-${k}`} aria-labelledby={`dt-${k}`} tabIndex={0} hidden={k !== 0} key={name}>
                  <div>
                    <h3>{name}</h3>
                    <p>{body}</p>
                    <a className="btn btn--sm" href="#contact"><Sq />{c.deploy.cta}</a>
                  </div>
                  <div className="frame ill" aria-hidden="true"><Brk /><svg viewBox="0 0 440 290" data-dep-art={k}></svg></div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact" id="contact" aria-labelledby="contact-h">
          <div className="container">
            <div className="contact__grid">
              <div className="contact__aside">
                <span className="tag rv">{c.contact.tag}</span>
                <h2 className="contact__title" id="contact-h">{c.contact.title.map((l) => <span className="ln" key={l}>{l}</span>)}</h2>
                <p className="sub">{c.contact.sub}<a href="mailto:hello@providus.ai" dir="ltr">hello@providus.ai</a>.</p>
              </div>
              <div className="fbox rv">
                <form className="form" data-contact noValidate>
                  <div className="form__row">
                    <div className="field"><label htmlFor="f-name">{c.contact.name[0]} <span className="req" aria-hidden="true">*</span></label><input className="input" id="f-name" name="name" type="text" autoComplete="name" required aria-describedby="e-name" placeholder={c.contact.name[1]} /><p className="field-error" id="e-name"></p></div>
                    <div className="field"><label htmlFor="f-email">{c.contact.email[0]} <span className="req" aria-hidden="true">*</span></label><input className="input" id="f-email" name="email" type="email" inputMode="email" autoComplete="email" required aria-describedby="e-email" placeholder={c.contact.email[1]} dir="ltr" /><p className="field-error" id="e-email"></p></div>
                  </div>
                  <div className="field"><label htmlFor="f-title">{c.contact.subject[0]}</label><input className="input" id="f-title" name="title" type="text" placeholder={c.contact.subject[1]} /></div>
                  <div className="field"><label htmlFor="f-msg">{c.contact.message[0]} <span className="req" aria-hidden="true">*</span></label><textarea className="input" id="f-msg" name="message" maxLength={2000} required aria-describedby="e-msg" placeholder={c.contact.message[1]}></textarea><p className="field-error" id="e-msg"></p></div>
                  <p className="form__status" role="status" aria-live="polite"></p>
                  <button className="btn" type="submit"><Sq /><span className="btn__label">{c.contact.send}</span></button>
                </form>
              </div>
            </div>
          </div>
        </section>
      </main>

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
              {modules.map((m) => <li key={m.name}><a href={m.href}>{m.name}</a></li>)}
              <li><a href={localePath(lang, "/industries")}>{n.industries}</a></li>
              <li><a href="#compare">{c.foot.compare}</a></li>
              <li><a href={home}>{n.benchmark}</a></li>
            </ul>
          </div>
          <div>
            <h4>{c.foot.providus}</h4>
            <ul>
              <li><a href={localePath(lang, "/pricing")}>{n.pricing}</a></li>
              <li><a href={localePath(lang, "/case-studies")}>{n.caseStudies}</a></li>
              <li><a href={localePath(lang, "/blogs")}>{c.foot.blog}</a></li>
              <li><a href={DOCS}>{n.docs} <Out /></a></li>
              <li><a href="https://platform.providus.ai/">{c.foot.tryDocai} <Out /></a></li>
              <li><a href="#contact">{c.foot.talk} <Out /></a></li>
            </ul>
          </div>
        </div>
        <div className="legal"><span dir="ltr">{c.foot.copyright}</span><span>{c.foot.note}</span></div>
      </footer>

      <PaiMotion words={c.form} />
    </div>
  );
}
