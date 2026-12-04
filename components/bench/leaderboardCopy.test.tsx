import { fireEvent, render, screen, within } from "@testing-library/react";
import { BREAKDOWNS, REPORT, table } from "@/lib/leaderboard";
import Board from "./Board";
import { LB_COPY } from "./leaderboardCopy";

const nums = (s: string) => new Set(s.match(/\d+(?:[.,]\d+)*/g) ?? []);
const en = LB_COPY.en, ar = LB_COPY.ar;

test("the Arabic report has every item, with the English item's figures", () => {
  const pairs: [string, string][] = [
    ...en.intro.map((t, i): [string, string] => [t, ar.intro[i]]),
    [en.tieNote, ar.tieNote],
    ...en.method.map((t, i): [string, string] => [t, ar.method[i]]),
    ...en.provenance.map((t, i): [string, string] => [t, ar.provenance[i]]),
    ...en.caveats.map((t, i): [string, string] => [t, ar.caveats[i]]),
    ...Object.entries(en.text).map(([k, t]): [string, string] => [t!, ar.text[k as keyof typeof ar.text]!]),
  ];
  expect(ar.method).toHaveLength(en.method.length);
  expect(ar.provenance).toHaveLength(en.provenance.length);
  expect(ar.caveats).toHaveLength(en.caveats.length);
  for (const [e, a] of pairs) {
    expect(a, e).toBeTruthy();
    for (const n of nums(e)) expect(nums(a), `${n} in: ${a}`).toContain(n);
  }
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
    expect(names()[0]).toBe("E4c + DocAI");
    expect(screen.getByText("[69.8, 73.6]")).toBeInTheDocument();
    expect(screen.getAllByText("≈ not clearly different")).toHaveLength(2);
  });

  test("a language shows that language's table; a column sorts by it", () => {
    render(<Board lang="en" />);
    fireEvent.click(screen.getByRole("button", { name: /^English/ }));
    expect(names()[0]).toBe("OCRVerse 4B");
    expect(screen.queryByText("≈ not clearly different")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: /^CER/ }));
    expect(names()[0]).toBe("PaddleOCR-VL-1.6"); // 9.9, the lowest English CER
    expect(screen.getByRole("columnheader", { name: /CER/ })).toHaveAttribute("aria-sort", "ascending");
  });
});
