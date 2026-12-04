import type { CSSProperties } from "react";
import { categoryLabel, pageLabel, t, type UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import type { Manifest, PageSummary } from "@/lib/types";
import IndustrySearch, { type SearchEntry } from "./IndustrySearch";
import { CASE_COPY, CASE_KEYS, CASES, SEARCH_COPY, type CaseStats } from "./useCases";
import { CONNECTORS, INT_COPY, WF_COPY, WORKFLOWS, type Workflow } from "./workflowData";

const arrow = <svg width="10" height="10" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 10 10 2M4 2h6v6" fill="none" stroke="currentColor" strokeWidth="1.4"/></svg>;
const num = (i: number, w = 3) => String(i + 1).padStart(w, "0");
const thumb = (id: string) => `/showcase/${id}/thumb.jpg`;

/** Section heading in the homepage's style: [N.01/03] > label, then a two-line h2. */
export function Head({ n, of, label, h, sub, extra }: { n: number; of: number; label: string; h: string[]; sub: string; extra?: React.ReactNode }) {
  return (
    <>
      <div className="label" data-inview><span className="label__n">[N.<b>{num(n - 1, 2)}</b>/{num(of - 1, 2)}]</span><span className="label__rule"></span><span>&gt; {label}</span><span className="label__line"></span></div>
      <div className="head">
        <div>
          <h2 className="h2" data-scramble><span className="ln">{h[0]}</span><span className="ln">{h[1]}</span></h2>
          <p className="sub rv">{sub}</p>
        </div>
        {extra}
      </div>
    </>
  );
}

/** Everything the industry search can find: each industry, its use cases and the document types they cover. */
function searchEntries(lang: UiLang): SearchEntry[] {
  const s = SEARCH_COPY[lang];
  return WORKFLOWS.flatMap((f) => {
    const x = f[lang];
    const base = localePath(lang, `/industries/${f.slug}`);
    const cases = CASES[f.slug] ?? [];
    return [
      { label: x.name, kind: s.industry, hint: x.tags.join(" · "), href: base, keys: [...x.tags, ...x.uses, ...cases.map((c) => c[lang].name)].join(" ") },
      ...cases.flatMap((c, i) => {
        const w = c[lang];
        const href = `${base}#uc-${i + 1}`;
        return [
          { label: w.name, kind: s.useCase, hint: x.name, href, keys: `${w.docs.join(" ")} ${CASE_KEYS[c.page]?.[lang] ?? ""} ${w.about}` },
          ...w.docs.map((d) => ({ label: d, kind: s.document, hint: `${w.name} · ${x.name}`, href, keys: CASE_KEYS[c.page]?.[lang] ?? "" })),
        ];
      }),
    ];
  });
}

function Search({ lang }: { lang: UiLang }) {
  const s = SEARCH_COPY[lang];
  return (
    <section className="container wf-search-row">
      <IndustrySearch entries={searchEntries(lang)} label={s.label} placeholder={s.placeholder} none={s.none} />
    </section>
  );
}

/** /industries: the four industries. */
export function WorkflowsHub({ lang, manifest }: { lang: UiLang; manifest: Manifest }) {
  const w = WF_COPY[lang].hub;
  const exists = new Set(manifest.categories.flatMap((c) => c.pages.map((p) => p.id)));
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="label" style={{ marginBottom: "18px" }}><span>{w.label}</span></p>
            <h1 className="display wf-display">{w.title[0]}<br />{w.title[1]}</h1>
          </div>
          <div className="hero__side">
            <p className="hero__lede">{w.lede}</p>
            <ol className="wf-pipe" aria-label={w.label}>
              {w.steps.map((s, i) => (
                <li key={s}><span className="wf-pipe__n">// {num(i, 2)}</span><b>{s}</b><span>{w.stepsSub[i]}</span></li>
              ))}
            </ol>
          </div>
        </div>
      </section>
      <Search lang={lang} />
      <section className="container">
        <div className="wf-grid">
          {WORKFLOWS.map((f, i) => {
            const x = f[lang];
            return (
              <a key={f.slug} className="wf-card rv" style={{ "--d": String(i % 2) } as CSSProperties} href={localePath(lang, `/industries/${f.slug}`)}>
                <div className="wf-card__docs" aria-hidden="true">
                  {[...new Set([...(CASES[f.slug] ?? []).map((c) => c.page), ...f.docs])].filter((d) => exists.has(d)).slice(0, 4).map((d) => <img key={d} src={thumb(d)} alt="" loading="lazy" />)}
                </div>
                <div className="doc__tags">{x.tags.map((tg) => <span key={tg}>{tg}</span>)}</div>
                <h3>{x.name}</h3>
                <p>{x.card}</p>
                <ul className="wf-card__cases">{x.uses.map((u) => <li key={u}>{u}</li>)}</ul>
                <div className="doc__foot"><span><i>//</i> {num(i)}</span><span className="doc__view">{w.open} {arrow}</span></div>
              </a>
            );
          })}
        </div>
      </section>
    </>
  );
}

/** /industries/<slug>: its use cases on real pages, then its workflow: input pages → rules and reconciliation →
 * output document. `stats` are each use-case page's numbers from its DocAI result. */
export function WorkflowPage({ lang, manifest, flow, stats }: { lang: UiLang; manifest: Manifest; flow: Workflow; stats: Record<string, CaseStats> }) {
  const x = flow[lang];
  const p = { ...WF_COPY[lang].page, ...x.page };
  const hub = WF_COPY[lang].hub;
  const k = { ...CASE_COPY[lang], label: x.page?.casesLabel ?? CASE_COPY[lang].label, h: x.page?.casesH ?? CASE_COPY[lang].h, sub: x.page?.casesSub ?? CASE_COPY[lang].sub };
  const cases = CASES[flow.slug] ?? [];
  const pages = new Map<string, { page: PageSummary; cat: string }>();
  for (const c of manifest.categories) for (const pg of c.pages) pages.set(pg.id, { page: pg, cat: categoryLabel(lang, c.key, c.label) });
  const docs = flow.docs.map((id) => pages.get(id)).filter((d) => d !== undefined);
  const next = WORKFLOWS[(WORKFLOWS.indexOf(flow) + 1) % WORKFLOWS.length];
  const passed = x.report.filter((r) => r[2] === "match").length;
  const json = {
    workflow: flow.key,
    documents: docs.length,
    checks: x.report.map(([check, , result, note]) => ({ check, result, ...(note ? { note } : {}) })),
    summary: Object.fromEntries(x.output.fields),
    status: x.output.status,
  };
  const sample = <span className="illus rv">{p.sample}</span>;

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="label" style={{ marginBottom: "18px" }}>
              <a className="wf-back" href={localePath(lang, "/industries")}>{p.back}</a><span aria-hidden="true">/</span><span>{x.name}</span>
            </p>
            <h1 className="display wf-display">{x.title}</h1>
          </div>
          <div className="hero__side">
            <div className="doc__tags">{x.tags.map((tg) => <span key={tg}>{tg}</span>)}</div>
            <p className="hero__lede">{x.lede}</p>
            <ol className="wf-pipe wf-pipe--links">
              {hub.steps.map((s, i) => (
                <li key={s}><a href={`#${["input", "rules", "output"][i]}`}><span className="wf-pipe__n">// {num(i, 2)}</span><b>{s}</b><span>{i === 2 && x.final ? x.final : hub.stepsSub[i]}</span></a></li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <Search lang={lang} />

      <section className="section container" id="use-cases">
        <Head n={1} of={4} label={k.label} h={k.h} sub={k.sub} />
        <div className="wf-cases">
          {cases.map((uc, i) => {
            const c = uc[lang];
            const hit = pages.get(uc.page);
            const st = stats[uc.page];
            if (!hit) return null;
            const href = localePath(lang, `/dataset/${uc.page}`);
            return (
              <article key={uc.page} id={`uc-${i + 1}`} className="wf-case rv">
                <a className="wf-case__page" data-id={uc.page} href={href} aria-label={`${k.open}: ${c.name}`}>
                  <img src={hit.page.thumb} alt="" loading="lazy" decoding="async" />
                  <span className="gcard__go" aria-hidden="true">{arrow}</span>
                </a>
                <div className="wf-case__body">
                  <span className="wf-pipe__n">// {num(i, 2)} · {pageLabel(lang, hit.page.subCategoryLabel)}</span>
                  <h3>{c.name}</h3>
                  <p className="wf-case__about">{c.about}</p>
                  <dl>
                    <div><dt>{k.docs}</dt><dd className="doc__tags">{c.docs.map((d) => <span key={d}>{d}</span>)}</dd></div>
                    <div><dt>{k.extracts}</dt><dd>{c.extracts}</dd></div>
                    <div><dt>{k.impact}</dt><dd><ul>{c.impact.map((m) => <li key={m}>{m}</li>)}</ul></dd></div>
                  </dl>
                  {st && (
                    <div className="wf-case__found">
                      <span>{k.found}</span>
                      <ul>
                        <li><b>{st.blocks}</b> {k.blocks}</li>
                        <li><b>{st.tables}</b> {k.tables}</li>
                        {st.seconds != null && <li><b>{st.seconds}</b> {k.seconds}</li>}
                        {st.model && <li dir="ltr">{st.model}</li>}
                      </ul>
                      {st.fields.length > 0 && <p><span>{k.fields}:</span> <code dir="ltr">{st.fields.join(" · ")}</code></p>}
                    </div>
                  )}
                  <a className="btn btn--sm" data-id={uc.page} href={href}><span className="btn__sq" aria-hidden="true"></span>{k.open}</a>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      <section className="section container" id="input">
        <Head n={2} of={4} label={p.s1} h={p.s1h} sub={p.s1sub} />
        <ul className="gal__grid wf-docs">
          {docs.map(({ page, cat }, i) => {
            const name = pageLabel(lang, page.subCategoryLabel);
            const meta = [cat, page.lang && t(lang, `lang.${page.lang}`)].filter(Boolean).join(" · ");
            return (
              <li key={page.id}>
                <a className="gcard rv" style={{ "--d": String(i % 6) } as CSSProperties} data-id={page.id} href={localePath(lang, `/dataset/${page.id}`)} title={`${name} · ${meta}`}>
                  <span className="gcard__mat"><img src={page.thumb} alt="" loading="lazy" decoding="async" /></span>
                  <span className="gcard__n"><i>//</i>{num(i, 4)}</span>
                  <span className="gcard__go" aria-hidden="true">{arrow}</span>
                  <span className="gcard__body">
                    <span className="gcard__name">{name}</span>
                    <span className="gcard__meta">{meta}</span>
                  </span>
                </a>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="section container" id="rules">
        <Head n={3} of={4} label={p.s2} h={p.s2h} sub={p.s2sub} extra={sample} />
        <div className="wf-recon">
          <div className="wf-rules rv">
            <h3>{p.rulesH}</h3>
            <ol>{x.rules.map((r, i) => <li key={r}><span className="wf-rules__n">R{i + 1}</span>{r}</li>)}</ol>
          </div>
          <div className="lb rv" style={{ "--d": "1" } as CSSProperties}>
            <div className="lb__bar wf-report__bar"><h3>{p.reportH}</h3><span>{passed} / {x.report.length} {p.match}</span></div>
            <div className="lb__scroll" tabIndex={0}>
              <table className="wf-report">
                <thead><tr><th scope="col">#</th>{p.cols.map((c) => <th key={c} scope="col">{c}</th>)}</tr></thead>
                <tbody>
                  {x.report.map(([check, from, result, note], i) => (
                    <tr key={check}>
                      <td><span className="rank">{num(i, 2)}</span></td>
                      <td>{check}{note && <span className="wf-note">{note}</span>}</td>
                      <td className="wf-from">{from}</td>
                      <td><span className={`wf-res wf-res--${result}`}>{result === "match" ? p.match : p.flag}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      <section className="section container" id="output">
        <Head n={4} of={4} label={p.s3} h={p.s3h} sub={p.s3sub} extra={sample} />
        <div className="wf-out">
          <article className="wf-paper rv" aria-label={p.doc}>
            <header><img src="/brand/logo-color.png" alt="" width="18" height="21" /><span>{x.output.title}</span></header>
            <dl>
              {x.output.fields.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
            </dl>
            <ul className="wf-paper__checks">
              {x.report.map(([check, , result, note]) => (
                <li key={check} className={`wf-res--${result}`}><span className="wf-res__dot" aria-hidden="true"></span>{check}{note && <em>{note}</em>}</li>
              ))}
            </ul>
            <footer><span>{p.status}</span><b>{x.output.status}</b></footer>
          </article>
          <div className="win rv" style={{ "--d": "1" } as CSSProperties}>
            <div className="win__bar"><span>{p.json}</span><span className="wf-json__file" dir="ltr">{flow.key}.json</span></div>
            <pre className="code wf-json" dir="ltr" tabIndex={0}>{JSON.stringify(json, null, 2)}</pre>
            <div className="win__status"><span>{p.sample.replace(/ —.*/, "")}</span><span dir="ltr">{docs.length} docs · {x.report.length} checks</span></div>
          </div>
        </div>
        <div className="wf-next">
          <a className="btn--ghost" href={localePath(lang, "/industries")}>{p.back}</a>
          <a className="btn" href={localePath(lang, `/industries/${next.slug}`)}><span className="btn__sq" aria-hidden="true"></span>{p.next}: {next[lang].name}</a>
        </div>
      </section>
    </>
  );
}

/** /integrations: the connectors, every one "Coming soon" until confirmed live, and the API that works today. */
export function Integrations({ lang }: { lang: UiLang }) {
  const c = INT_COPY[lang];
  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="label" style={{ marginBottom: "18px" }}><span>{c.label}</span></p>
            <h1 className="display wf-display">{c.title[0]}<br />{c.title[1]}</h1>
          </div>
          <div className="hero__side">
            <p className="hero__lede">{c.lede}</p>
            <div className="hero__ctas">
              <a className="btn" href="https://docs.providus.ai/introduction" target="_blank" rel="noopener"><span className="btn__sq" aria-hidden="true"></span>{c.docs}</a>
              <a className="btn--ghost" href="https://providus.ai/#cta-contact" target="_blank" rel="noopener">{arrow}{c.talk}</a>
            </div>
          </div>
        </div>
      </section>
      {CONNECTORS.map((g, gi) => (
        <section key={g.group.en} className="section container wf-int">
          <div className="label" data-inview><span className="label__n">[N.<b>{num(gi, 2)}</b>/{num(CONNECTORS.length - 1, 2)}]</span><span className="label__rule"></span><span>&gt; {g.group[lang]}</span><span className="label__line"></span></div>
          <p className="sub rv wf-int__note">{g.note[lang]}</p>
          <ul className="wf-tiles">
            {g.items.map(([name, logo], i) => (
              <li key={name} className="wf-tile rv" style={{ "--d": String(i % 4) } as CSSProperties}>
                <span className="wf-tile__mark"><img src={`/integrations/${logo}.svg`} alt="" width="48" height="48" loading="lazy" /></span>
                <span className="wf-tile__name" dir="ltr">{name}</span>
                <span className="wf-tile__soon">{c.soon}</span>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <section className="section container">
        <div className="wf-api rv">
          <div><h3>{c.api}</h3><p>{c.apiNote}</p></div>
          <div className="hero__ctas">
            <a className="btn" href="https://docs.providus.ai/introduction" target="_blank" rel="noopener"><span className="btn__sq" aria-hidden="true"></span>{c.docs}</a>
            <span className="wf-api__ask">{c.ask} <a href="https://providus.ai/#cta-contact" target="_blank" rel="noopener">{c.talk} ↗</a></span>
          </div>
        </div>
      </section>
    </>
  );
}
