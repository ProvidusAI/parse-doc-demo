"use client";
// The report's breakdown tables behind one tab strip. Every cell is the report's string; the best figure in each
// column (By category: in each row) is marked.
import { useState } from "react";
import { categoryLabel, type UiLang } from "@/lib/i18n";
import { bestByColumn, bestInRow, BREAKDOWNS, parseScore, splitName, table, type Breakdown } from "@/lib/leaderboard";
import { SystemName } from "./Board";
import { headLabel, LB_COPY } from "./leaderboardCopy";
import Rich from "./Rich";

/** "Travel and transport" → travel_transport, the site's category key */
const catKey = (name: string) => name.toLowerCase().replace(/ and /g, "_").replace(/\s+/g, "_");

function Cell({ v, best }: { v: string; best: boolean }) {
  return <td className="num">{best ? <b className="lb-best">{v}</b> : v}</td>;
}

function Panel({ lang, name }: { lang: UiLang; name: Breakdown }) {
  const t = table(name);
  const byCat = name === "By category: Overall";
  const best = bestByColumn(t);
  const text = LB_COPY[lang].text[name];
  return (
    <>
      {text && <p className="lbx__text"><Rich text={text} /></p>}
      <div className="lb">
        <div className="lb__scroll" tabIndex={0} aria-label={LB_COPY[lang].board.tableAria}>
          <table className={byCat ? "lb__cat" : undefined}>
            <caption className="sr-only">{LB_COPY[lang].tabs[name]}</caption>
            <thead>
              <tr>
                {t.head.map((h, i) => (
                  <th key={i} scope="col" className={i === 0 ? undefined : "num"}>
                    {byCat && i > 1 ? <span dir="ltr">{splitName(h).name}</span> : h === "Row" ? LB_COPY[lang].board.system : headLabel(lang, h)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map((r) => {
                const rowBest = byCat ? bestInRow(r.slice(2)) : NaN;
                return (
                  <tr key={r[0]}>
                    <th scope="row">{byCat ? categoryLabel(lang, catKey(r[0]), r[0]) : <SystemName lang={lang} row={r[0]} />}</th>
                    {r.slice(1).map((v, j) => {
                      const i = j + 1;
                      const isBest = byCat ? i > 1 && parseScore(v).v === rowBest : best.get(i) === parseScore(v).v;
                      return <Cell key={i} v={v} best={isBest} />;
                    })}
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}

export default function Breakdowns({ lang }: { lang: UiLang }) {
  const c = LB_COPY[lang];
  const [at, setAt] = useState<Breakdown>(BREAKDOWNS[0]);
  return (
    <div className="lbx">
      <div className="chips lbx__tabs" role="tablist" aria-label={c.page.breakdowns.tabsAria}>
        {BREAKDOWNS.map((b, i) => (
          <button key={b} type="button" role="tab" id={`lbx-tab-${i}`} aria-controls="lbx-panel" className="chip" aria-selected={b === at} onClick={() => setAt(b)}>
            {c.tabs[b]}
          </button>
        ))}
      </div>
      <div className="lbx__panel" role="tabpanel" id="lbx-panel" aria-labelledby={`lbx-tab-${BREAKDOWNS.indexOf(at)}`}>
        <Panel lang={lang} name={at} />
      </div>
    </div>
  );
}
