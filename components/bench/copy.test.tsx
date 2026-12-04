import { COPY } from "./copy";

// every English line has an Arabic one, so a change to the homepage can't leave a hole on /ar
const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;

test("the Arabic homepage has every line the English one has", () => {
  expect(shape(COPY.ar)).toEqual(shape(COPY.en));
  expect(COPY.ar.dir).toBe("rtl");
});
