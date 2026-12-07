import { render, screen } from "@testing-library/react";
import { PAI } from "./copy";
import ProvidusAiHome from "./ProvidusAiHome";

// next/font only works inside the Next build.
vi.mock("next/font/google", () => {
  const font = () => ({ variable: "", className: "" });
  return { Geist: font, Geist_Mono: font, Archivo: font };
});
// Animations need a real browser (canvas, matchMedia); this test checks the markup only.
vi.mock("./PaiMotion", () => ({ default: () => null }));

// Same keys and list lengths in both languages; strings may differ.
const shape = (v: unknown): unknown =>
  Array.isArray(v) ? v.map(shape) : v && typeof v === "object" ? Object.fromEntries(Object.entries(v).map(([k, x]) => [k, shape(x)])) : typeof v;

test("Arabic copy has every key and list item the English has", () => {
  expect(shape(PAI.ar)).toEqual(shape(PAI.en));
  expect(PAI.ar.compare.rows.map((r) => r.slice(1).map((m) => (m as string[])[0]))).toEqual(PAI.en.compare.rows.map((r) => r.slice(1).map((m) => (m as string[])[0])));
});

test("homepage renders the hero, the comparison table and the live page count", () => {
  render(<ProvidusAiHome lang="en" pages={889} cats={9} />);
  expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  expect(screen.getByRole("table")).toBeInTheDocument();
  expect(document.body.textContent).toContain("889");
});
