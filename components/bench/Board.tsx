"use client";
// The leaderboard table: the report's Board (all pages) or one document language, sortable by any column. Server-
// rendered with the report's order, so it reads the same before the script runs.
import { useState } from "react";
import type { UiLang } from "@/lib/i18n";
import { board, LANGS, lowerIsBetter, overallCol, parseScore, sorted, splitName, type View } from "@/lib/leaderboard";
import { headLabel, LB_COPY } from "./leaderboardCopy";
import Rich from "./Rich";

const VIEWS: View[] = ["all", ...LANGS];
/** the two rows the report says are not clearly different (Board, all pages) */
export const TIED = ["PaddleOCR-VL-1.6", "Qwen3-VL-8B Instruct"];

/** A system's name, with the report's bracketed note as a tag. */
export function SystemName({ lang, row }: { lang: UiLang; row: string }) {
  const { name, note } = splitName(row);
  return (
    <>
      <span className="pname" dir="ltr">{name}</span>
      {note && <span className="ptype" dir={LB_COPY[lang].notes[note] ? undefined : "ltr"}>{LB_COPY[lang].notes[note] ?? note}</span>}
    </>
  );
}

const total = (pages: string) => pages.split("/")[1];

export default function Board({ lang }: { lang: UiLang }) {
  const c = LB_COPY[lang].board;
  const [view, setView] = useState<View>("all");
  const { cols, rows } = board(view);
  const oc = overallCol(view);
  const [sortCol, setSort] = useState(oc);
  const by = cols.includes(sortCol) ? sortCol : oc;
  const rank = new Map(sorted(rows, oc).map((r, i) => [r.row, i + 1]));
  const shown = sorted(rows, by);
  const metrics = cols.filter((h) => h !== "Pages" && h !== oc);
  const counts = Object.fromEntries(VIEWS.map((v) => [v, total(board(v).rows[0].cells.Pages)]));

  return (
    <div className="lb" data-board>
      <div className="lb__bar">
        <div className="chips" role="group" aria-label={c.viewsAria}>
          {VIEWS.map((v) => (
            <button key={v} type="button" className="chip lbv" aria-pressed={v === view} onClick={() => setView(v)}>
              {c.views[v]} <b>{counts[v]}</b>
            </button>
          ))}
        </div>
      </div>
      <div className="lb__scroll" tabIndex={0} aria-label={c.tableAria}>
        <table className="lb__board">
          <caption className="sr-only">{c.caption} · {c.views[view]}</caption>
          <thead>
            <tr>
              <th scope="col">{c.rank}</th>
              <th scope="col">{c.system}</th>
              {[oc, ...metrics].map((h) => (
                <th key={h} scope="col" className={h === oc ? undefined : "num"} aria-sort={h === by ? (lowerIsBetter(h) ? "ascending" : "descending") : undefined}>
                  <button type="button" aria-pressed={h === by} title={c.sortBy.replace("{col}", headLabel(lang, h))} onClick={() => setSort(h)}>
                    {headLabel(lang, h)}{h === by ? (lowerIsBetter(h) ? " ↑" : " ↓") : ""}
                  </button>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {shown.map((r) => {
              const n = rank.get(r.row)!;
              const s = parseScore(r.cells[oc]);
              // the report's own strings: "71.7" and "[69.8, 73.6]"
              const [value, range] = r.cells[oc].split(/\s(?=\[)/);
              const tied = view === "all" && TIED.includes(r.row);
              return (
                <tr key={r.row}>
                  <td><span className={`rank ${n === 1 ? "rank--1" : ""}`}>{String(n).padStart(2, "0")}</span></td>
                  <td>
                    <SystemName lang={lang} row={r.row} />
                    {tied && <a className="lb-tie" href="#tie" aria-label={c.tieAria}>{c.tie}</a>}
                  </td>
                  <td>
                    <div className="score">
                      <div className="score__bar">
                        <div className="score__track"><span className="score__fill" style={{ "--v": (s.v / 100).toFixed(3) } as React.CSSProperties}></span></div>
                        {s.lo != null && <span className="score__ci" style={{ insetInlineStart: `${s.lo}%`, width: `${s.hi! - s.lo}%` }} aria-hidden="true"></span>}
                      </div>
                      <b>{value}</b>
                      {range && <span className="score__range" dir="ltr" title={c.ci}>{range}</span>}
                    </div>
                  </td>
                  {metrics.map((h) => <td key={h} className="num">{r.cells[h]}</td>)}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {view === "all" && <p className="lb-note" id="tie"><span aria-hidden="true">≈ </span><Rich text={LB_COPY[lang].tieNote} /></p>}
      <div className="lb__foot"><span>{c.pages.replace("{pages}", rows[0].cells.Pages)}</span><span>{c.foot}</span></div>
    </div>
  );
}
