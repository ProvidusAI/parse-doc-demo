import type { UiLang } from "@/lib/i18n";
import { board, PAGES, SCORER, VERSION } from "@/lib/leaderboard";
import Board from "./Board";
import Breakdowns from "./Breakdowns";
import { LB_COPY } from "./leaderboardCopy";
import Rich from "./Rich";
import { Head } from "./Workflows";

/** "Label: rest" → the label and the rest; items with no short label come back whole. */
function lead(s: string): [string | null, string] {
  const m = s.match(/^\*\*(.+?)\*\*:\s*(.*)$/) ?? s.match(/^([^:`]{2,40}):\s+(.*)$/);
  return m ? [m[1], m[2]] : [null, s];
}

function Item({ text }: { text: string }) {
  const [label, rest] = lead(text);
  return <li>{label && <b className="lbm__k">{label}</b>}<span><Rich text={rest} /></span></li>;
}

/** /leaderboard: the board, every breakdown, then how the scores were made and what they don't say. */
export default function LeaderboardPage({ lang }: { lang: UiLang }) {
  const c = LB_COPY[lang];
  const p = c.page;
  const systems = board("all").rows.length;
  const perRow = c.provenance.filter((s) => s.startsWith("**"));
  const shared = c.provenance.filter((s) => !s.startsWith("**"));
  const facts: [string, string][] = [[String(PAGES), p.facts[0]], [String(systems), p.facts[1]], [VERSION, p.facts[2]], [SCORER, p.facts[3]]];

  return (
    <>
      <section className="hero">
        <div className="container hero__grid">
          <div>
            <p className="label" style={{ marginBottom: "18px" }}><span>{p.label}</span></p>
            <h1 className="display wf-display">{p.title[0]}<br />{p.title[1]}</h1>
          </div>
          <div className="hero__side">
            <p className="hero__lede">{p.lede}</p>
            <dl className="lbf">
              {facts.map(([v, k]) => <div key={k}><dt>{k}</dt><dd dir="ltr">{v}</dd></div>)}
            </dl>
          </div>
        </div>
      </section>

      <section className="section container" id="board">
        <Head n={1} of={4} label={p.board.label} h={p.board.h2} sub={p.board.sub} />
        <Board lang={lang} />
        <div className="lbx__intro">{c.intro.map((t) => <p key={t}><Rich text={t} /></p>)}</div>
      </section>

      <section className="section container" id="breakdowns">
        <Head n={2} of={4} label={p.breakdowns.label} h={p.breakdowns.h2} sub={p.breakdowns.sub} />
        <Breakdowns lang={lang} />
      </section>

      <section className="section container" id="method">
        <Head n={3} of={4} label={p.method.label} h={p.method.h2} sub={p.method.sub} />
        <ul className="lbm">{c.method.map((t) => <Item key={t} text={t} />)}</ul>
        <div className="lbr">
          <div>
            <h3 className="lbr__h">{p.method.runs}</h3>
            {perRow.map((t) => {
              const [name, rest] = lead(t);
              return (
                <details key={t} className="lbr__row">
                  <summary dir="auto">{name}</summary>
                  <p><Rich text={rest} /></p>
                </details>
              );
            })}
          </div>
          <div>
            <h3 className="lbr__h">{p.method.shared}</h3>
            <ul className="lbm lbm--one">{shared.map((t) => <Item key={t} text={t} />)}</ul>
          </div>
        </div>
      </section>

      <section className="section container" id="caveats">
        <Head n={4} of={4} label={p.caveats.label} h={p.caveats.h2} sub={p.caveats.sub} />
        <ul className="lbm">{c.caveats.map((t) => <li key={t}><span><Rich text={t} /></span></li>)}</ul>
      </section>
    </>
  );
}
