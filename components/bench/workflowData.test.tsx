import { CONNECTORS, INT_COPY, WF_COPY, WORKFLOWS } from "./workflowData";

const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;

test("every demo says the same things in English and Arabic", () => {
  for (const w of WORKFLOWS) {
    expect(shape(w.ar)).toEqual(shape(w.en));
    // the report's results are data, not words: they must agree too
    expect(w.ar.report.map((r) => r[2])).toEqual(w.en.report.map((r) => r[2]));
    expect(w.en.report).toHaveLength(w.en.rules.length);
  }
  expect(shape(WF_COPY.ar)).toEqual(shape(WF_COPY.en));
  expect(shape(INT_COPY.ar)).toEqual(shape(INT_COPY.en));
});

test("the four demos from the brief, each with its own address and input pages", () => {
  expect(WORKFLOWS.map((w) => w.slug)).toEqual(["financials", "insurance", "healthcare", "supply-chain"]);
  for (const w of WORKFLOWS) expect(w.docs.length).toBeGreaterThanOrEqual(4);
  expect(CONNECTORS.flatMap((g) => g.items.map(([n]) => n))).toEqual(expect.arrayContaining(["Salesforce", "NetSuite", "Microsoft Dynamics 365"]));
});

test("each industry has use cases in both languages, each with search words", async () => {
  const { CASES, CASE_KEYS } = await import("./useCases");
  for (const w of WORKFLOWS) {
    const cases = CASES[w.slug];
    expect(cases.length).toBeGreaterThanOrEqual(3);
    for (const c of cases) {
      expect(shape(c.ar)).toEqual(shape(c.en));
      expect(CASE_KEYS[c.page]).toBeDefined();
    }
  }
});
