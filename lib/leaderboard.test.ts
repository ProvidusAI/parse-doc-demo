import { bestByColumn, board, BREAKDOWNS, LANGS, PAGES, parseScore, REPORT, sorted, splitName, table } from "./leaderboard";

test("the board is the report's: 7 rows on all 947 pages, best first, with intervals", () => {
  const { cols, rows } = board("all");
  expect(cols).toEqual(["Pages", "Overall [95% CI]", "CER", "WER", "chrF", "TEDS", "Table words F1", "Numbers F1"]);
  expect(rows.map((r) => r.row)).toEqual([
    "E4c + DocAI (production output)", "E4c (own answers)", "PaddleOCR-VL-1.6", "Qwen3-VL-8B Instruct",
    "OCRVerse 4B", "GLM-OCR", "MinerU 2.5 (2509, 1.2B)",
  ]);
  expect(rows[0].cells["Overall [95% CI]"]).toBe("71.7 [69.8, 73.6]");
  expect(rows[6].cells["Numbers F1"]).toBe("3.9");
  expect(rows.every((r) => r.cells.Pages === `${PAGES}/${PAGES}`)).toBe(true);
  expect(sorted(rows, "Overall [95% CI]").map((r) => r.row)).toEqual(rows.map((r) => r.row));
});

test("each language has its own table, and English ranks differently", () => {
  expect(LANGS.map((l) => board(l).rows[0].cells.Pages)).toEqual(["473/473", "280/280", "194/194"]);
  expect(sorted(board("en").rows, "Overall")[0].row).toBe("OCRVerse 4B"); // 78.8, ahead of PaddleOCR-VL-1.6's 78.7
});

test("CER sorts smallest first; scores parse with and without an interval", () => {
  expect(sorted(board("all").rows, "CER")[0].cells.CER).toBe("14.2");
  expect(parseScore("71.7 [69.8, 73.6]")).toEqual({ v: 71.7, lo: 69.8, hi: 73.6 });
  expect(parseScore("–").v).toBeNaN();
  expect(splitName("MinerU 2.5 (2509, 1.2B)")).toEqual({ name: "MinerU 2.5", note: "2509, 1.2B" });
});

test("every breakdown has its table, and the best mark follows the column's direction", () => {
  for (const b of BREAKDOWNS) expect(table(b).rows.length).toBeGreaterThan(0);
  expect(table("By category: Overall").rows).toHaveLength(18);
  const persian = table("Persian forms");
  expect(bestByColumn(persian).get(2)).toBe(0.03); // per 1,000 letters: lower is better
  expect(bestByColumn(table("Detail")).get(2)).toBeUndefined(); // Tables is a count, not a score
  expect(REPORT.Caveats.bullets).toHaveLength(13);
});
