import { fireEvent, render, screen, within } from "@testing-library/react";
import { BREAKDOWNS, REPORT, table } from "@/lib/leaderboard";
import Board from "./Board";
import { LB_COPY } from "./leaderboardCopy";

const nums = (s: string) => new Set(s.match(/\d+(?:[.,]\d+)*/g) ?? []);
const en = LB_COPY.en, ar = LB_COPY.ar;

test("the Arabic copy has every item, with the English item's figures", () => {
  const items = (c: typeof en) => [c.page.lede, c.tieNote, ...Object.values(c.text), ...c.glossary.map((g) => g[1]), ...c.method, ...c.caveats];
  const e = items(en), a = items(ar);
  expect(a).toHaveLength(e.length);
  expect(ar.glossary.map((g) => g[0])).toEqual(en.glossary.map((g) => g[0]));
  e.forEach((t, i) => {
    expect(a[i], t).toBeTruthy();
    for (const n of nums(t)) expect(nums(a[i]), `${n} in: ${a[i]}`).toContain(n);
  });
});

test("every table heading has an Arabic name (or is a metric name kept as is)", () => {
  const kept = new Set(["#", "Row", "CER", "WER", "chrF", "TEDS"]);
  const heads = new Set([...BREAKDOWNS.flatMap((b) => table(b).head), ...Object.values(REPORT["By language"].tables).flatMap((t) => t.head), ...table("Board").head]);
  const systems = new Set(table("Board").rows.map((r) => r[1]));
  for (const h of heads) if (!kept.has(h) && !systems.has(h)) expect(ar.head[h], h).toBeTruthy();
});

describe("board", () => {
  const names = () => within(screen.getByRole("table")).getAllByRole("row").slice(1).map((r) => r.querySelector(".pname")!.textContent);

  test("ranks all pages by Overall, shows intervals and the tie", () => {
    render(<Board lang="en" />);
    expect(names()[0]).toBe("DocAI + DI-arabic");
    expect(screen.getByText("[69.8, 73.6]")).toBeInTheDocument();
    expect(screen.getAllByText("≈ too close to call")).toHaveLength(2);
  });

  test("a language shows that language's table; a column sorts by it", () => {
    render(<Board lang="en" />);
    fireEvent.click(screen.getByRole("button", { name: /^English/ }));
    expect(names()[0]).toBe("OCRVerse 4B");
    expect(screen.queryByText("≈ too close to call")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^CER/ }));
    expect(names()[0]).toBe("PaddleOCR-VL-1.6"); // 9.9, the lowest English CER
    expect(screen.getByRole("columnheader", { name: /CER/ })).toHaveAttribute("aria-sort", "ascending");
  });
});
