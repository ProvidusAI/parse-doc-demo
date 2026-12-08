import { benchData } from "@/lib/bench";
import type { UiLang } from "@/lib/i18n";
import { BENCH, HOME } from "@/lib/locale";
import type { Manifest } from "@/lib/types";
import { PaiNavBar } from "../providusai/PaiNav";
import { BenchFooter, geist, geistMono } from "./BenchChrome";
import BenchMotion from "./BenchMotion";
import { COPY } from "./copy";

/** A page in the homepage's look: its nav and footer, and its script, so reveals and the DocAI pop-up on any
 * `a.gcard[data-id]` work here too. `other` is this page in the other language. */
export default function BenchPage({ lang, manifest, other, current, children }: {
  lang: UiLang;
  manifest: Manifest;
  other: string;
  current?: "leaderboard" | "industries" | "integrations" | "pricing" | "case-studies" | "blogs";
  children: React.ReactNode;
}) {
  const c = COPY[lang];
  const data = benchData(manifest, lang);
  const tab = current === "leaderboard" ? "benchmarks" : current === "pricing" || current === "industries" ? current : undefined;
  return (
    <>
    <PaiNavBar lang={lang} at={HOME[lang]} other={other} current={tab} />
    <div className={`pb ${geist.variable} ${geistMono.variable}`} lang={lang} dir={c.dir}>
      <a className="skip-link" href="#main">{c.nav.skip}</a>
      <main id="main">{children}</main>
      <BenchFooter c={c} at={BENCH[lang]} />
      <BenchMotion data={data} words={c.script} />
    </div>
    </>
  );
}
