import { cellAccuracyNote, pickKey, pickUnits, segmentHex, segmentTag, tableStatusNote } from "./segments";

test("type colours match DocAI, unknown types fall back to other", () => {
  expect(segmentHex("table")).toBe("#f97316");
  expect(segmentHex("title")).toBe("#ef4444");
  expect(segmentHex("mystery")).toBe(segmentHex("other"));
});

test("corner tag is chunk number and wire type, like DocAI", () => {
  expect(segmentTag(9, "figure")).toBe("9.figure");
  expect(segmentTag(3, "page_number")).toBe("3.page_number");
  expect(segmentTag(2, "mystery")).toBe("2.other");
});

describe("cell picking is DocAI's (table-cell-match cellAsSegment): always the one cell", () => {
  const b = (x0: number, y0: number) => ({ page: 1, x0, y0, x1: x0 + 100, y1: y0 + 20 });
  const c = (row: number, col: number, text: string) => ({ row, col, text, header: false, rowSpan: 1, colSpan: 1, box: b(col * 100, row * 20) });
  const cells = [c(0, 0, "Item"), c(0, 1, "Qty"), c(1, 0, "Product 1"), c(1, 1, "10")];

  test("one unit per cell, keyed <segment>#r<row>c<col>, with the cell's own box", () => {
    const units = pickUnits("t", cells);
    expect(units.map((u) => u.key)).toEqual(["t#r0c0", "t#r0c1", "t#r1c0", "t#r1c1"]);
    expect(units[2]).toEqual({ key: "t#r1c0", box: b(0, 20), text: "Product 1" });
    expect(pickKey("t", cells[3])).toBe("t#r1c1");
  });
});

describe("table notes are DocAI's (cellAccuracyNote, tableStatusNote)", () => {
  const seg = (extra: object) => ({ id: "t", type: "table", label: "table", text: "", textless: false, box: null, ...extra });

  test("accuracy: none when both axes measured; columns-only or whole-cell note otherwise", () => {
    expect(cellAccuracyNote(seg({ cellGrid: { rows: "detected", cols: "detected" } }))).toBeNull();
    expect(cellAccuracyNote(seg({ cellGrid: null }))).toBeNull();
    expect(cellAccuracyNote(seg({ cellGrid: { rows: "detected", cols: "estimated" } }))).toBe("note.colsEstimated");
    expect(cellAccuracyNote(seg({ cellGrid: { rows: "estimated", cols: "detected" } }))).toBe("note.cellsEstimated");
    expect(cellAccuracyNote(seg({ cellGrid: { rows: "estimated", cols: "estimated" } }))).toBe("note.cellsEstimated");
  });

  test("status: partial and failed get a note with the reason; recovered and none do not", () => {
    expect(tableStatusNote(seg({ contentStatus: "partial", contentStatusReason: "2 of 5 rows" }))).toEqual({ key: "note.tablePartial", reason: "2 of 5 rows" });
    expect(tableStatusNote(seg({ contentStatus: "failed" }))).toEqual({ key: "note.tableFailed", reason: null });
    expect(tableStatusNote(seg({ type: "text", contentStatus: "failed" }))).toEqual({ key: "note.regionFailed", reason: null });
    expect(tableStatusNote(seg({ contentStatus: "recovered" }))).toBeNull();
    expect(tableStatusNote(seg({}))).toBeNull();
  });
});
