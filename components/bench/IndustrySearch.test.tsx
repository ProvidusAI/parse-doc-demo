import { suggest, type SearchEntry } from "./IndustrySearch";

const e = (label: string, keys = ""): SearchEntry => ({ label, keys, kind: "", hint: "", href: `#${label}` });
const entries = [e("Claims processing"), e("Expense claims"), e("Insurance", "claim forms"), e("الذمم الدائنة ومعالجة الفواتير", "فاتورة ضريبة")];

test("names that start with the query come first, then names that contain it, then other words", () => {
  expect(suggest(entries, "clai").map((x) => x.label)).toEqual(["Claims processing", "Expense claims", "Insurance"]);
  expect(suggest(entries, "")).toEqual([]);
});

test("Arabic matches with or without the taa marbuta and alef forms", () => {
  expect(suggest(entries, "فاتوره").map((x) => x.label)).toEqual(["الذمم الدائنة ومعالجة الفواتير"]);
});
