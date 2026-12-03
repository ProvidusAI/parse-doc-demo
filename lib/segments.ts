import type { Box, GroundedCell, Segment } from "./types";
import type { UiKey } from "./i18n";

/** DocAI's element-type colours (docai-web lib/segment-colors.ts), so pages read the same as in the app. */
const SEGMENT_HEX: Record<string, string> = {
  text: "#3b82f6",
  title: "#ef4444",
  table: "#f97316",
  figure: "#22c55e",
  header: "#6366f1",
  footer: "#eab308",
  page_number: "#84cc16",
  logo: "#06b6d4",
  stamp: "#d946ef",
  signature: "#ec4899",
  caption: "#a3a3a3",
  chart: "#a3a3a3",
  formula: "#a3a3a3",
  code: "#a3a3a3",
  decoration: "#a3a3a3",
  other: "#a3a3a3",
};

const known = (type: string) => (Object.hasOwn(SEGMENT_HEX, type) ? type : "other");

export const segmentHex = (type: string) => SEGMENT_HEX[known(type)];

/** Corner tag on a page box: chunk number and wire type, e.g. "9.figure". */
export const segmentTag = (n: number, type: string) => `${n}.${known(type)}`;

/** What a click picks on a table: always the one cell, with its own box (DocAI's cellAsSegment). */
export interface PickUnit {
  key: string;
  box: Box;
  text: string;
}

/** The pick key of a cell: `<seg>#r<row>c<col>`, as DocAI ids a picked cell. */
export const pickKey = (segmentId: string, c: GroundedCell) => `${segmentId}#r${c.row}c${c.col}`;

/** The table's pickable cells, in grid order. */
export const pickUnits = (segmentId: string, cells: GroundedCell[]): PickUnit[] =>
  cells.map((c) => ({ key: pickKey(segmentId, c), box: c.box, text: c.text }));

/** DocAI's cellAccuracyNote: how far to trust the cell boxes; null when both axes were measured. */
export function cellAccuracyNote(s: Segment): UiKey | null {
  const g = s.cellGrid;
  if (!g || (g.rows === "detected" && g.cols === "detected")) return null;
  return g.rows === "detected" ? "note.colsEstimated" : "note.cellsEstimated";
}

/** DocAI's tableStatusNote: a region E4c could not read, or read only in part. */
export function tableStatusNote(s: Segment): { key: UiKey; reason: string | null } | null {
  const key = s.contentStatus === "failed" ? (s.type === "table" ? "note.tableFailed" : "note.regionFailed")
    : s.contentStatus === "partial" ? "note.tablePartial" : null;
  return key && { key, reason: s.contentStatusReason?.trim() || null };
}
