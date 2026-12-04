/**
 * The ProvidusBench v1 leaderboard. `leaderboard-v1.json` holds the tables the site shows from the scorer's report
 * (leaderboard.md, version 2026-11-27): every cell is the report's own string, so figures appear exactly as written.
 * Providus's model is listed under its public name, DI-arabic. The page's words are in components/bench/leaderboardCopy.ts.
 */
import report from "./leaderboard-v1.json";

export interface Table {
  head: string[];
  rows: string[][];
}
interface Section {
  tables: Record<string, Table>;
}

export const REPORT = report as unknown as Record<string, Section>;

export const VERSION = "2026-11-27";
export const PAGES = 947;

export const LANGS = ["ar", "en", "ar-en"] as const;
export type DocLang = (typeof LANGS)[number];
export type View = "all" | DocLang;

/** the breakdown tables shown (By language is the board's language filter instead) */
export const BREAKDOWNS = ["By category: Overall", "PDF page vs photo or scan", "Pages with and without tables"] as const;
export type Breakdown = (typeof BREAKDOWNS)[number];

export const table = (section: string, key = "main"): Table => REPORT[section].tables[key];

/** "71.7 [69.8, 73.6]" → value and interval; a plain "71.7" has no interval */
export function parseScore(cell: string): { v: number; lo?: number; hi?: number } {
  const m = cell.match(/^(-?[\d.]+)(?:\s*\[(-?[\d.]+),\s*(-?[\d.]+)\])?/);
  if (!m) return { v: NaN };
  return { v: +m[1], ...(m[2] ? { lo: +m[2], hi: +m[3] } : {}) };
}

/** Columns where a smaller number is better: the error rates. */
export const lowerIsBetter = (col: string) => /CER|WER/.test(col);

/** A system's name split into what it is and the report's note in brackets: "DI-arabic (model alone)" → DI-arabic, model alone. */
export function splitName(row: string): { name: string; note?: string } {
  const m = row.match(/^(.*?)\s*\((.+)\)$/);
  return m ? { name: m[1], note: m[2] } : { name: row };
}

export interface BoardRow {
  /** the report's row name */
  row: string;
  /** cells by column name, the report's strings */
  cells: Record<string, string>;
}

/** The board for one view: all pages (the report's Board) or one document language (its By language table). */
export function board(view: View): { cols: string[]; rows: BoardRow[] } {
  const t = view === "all" ? table("Board") : table("By language", view);
  const skip = new Set(["#", "Row"]);
  const cols = t.head.filter((h) => !skip.has(h));
  const rows = t.rows.map((r) => {
    const cells: Record<string, string> = {};
    t.head.forEach((h, i) => (cells[h] = r[i]));
    return { row: cells.Row, cells };
  });
  return { cols, rows };
}

/** The overall column's name in a view (the Board calls it "Overall [95% CI]"). */
export const overallCol = (view: View) => (view === "all" ? "Overall [95% CI]" : "Overall");

/** Rows sorted best first by `col` (ties keep the report's order). */
export function sorted(rows: BoardRow[], col: string): BoardRow[] {
  const sign = lowerIsBetter(col) ? 1 : -1;
  return [...rows].sort((a, b) => sign * (parseScore(a.cells[col]).v - parseScore(b.cells[col]).v));
}

/** The best value in each numeric column of a table (by column index); columns with no numbers are left out. */
export function bestByColumn(t: Table): Map<number, number> {
  const best = new Map<number, number>();
  t.head.forEach((h, i) => {
    if (/Pages|^Row$|^Category$/.test(h)) return;
    const vals = t.rows.map((r) => parseScore(r[i]).v).filter((v) => !Number.isNaN(v));
    if (vals.length) best.set(i, lowerIsBetter(h) ? Math.min(...vals) : Math.max(...vals));
  });
  return best;
}

/** The best value in each row of a table whose columns are systems (By category). */
export const bestInRow = (cells: string[]) => Math.max(...cells.map((c) => parseScore(c).v).filter((v) => !Number.isNaN(v)));
