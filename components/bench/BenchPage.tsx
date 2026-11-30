import { benchData } from "@/lib/bench";
import type { UiLang } from "@/lib/i18n";
import { HOME } from "@/lib/locale";
import type { Manifest } from "@/lib/types";
import { BenchFooter, BenchNav, geist, geistMono } from "./BenchChrome";
import BenchMotion from "./BenchMotion";
import { COPY } from "./copy";

/** A page in the homepage's look: its nav and footer, and its script, so reveals and the DocAI pop-up on any
 * `a.gcard[data-id]` work here too. `other` is this page in the other language. */
export default function BenchPage({ lang, manifest, other, current, children }: {
  lang: UiLang;
  manifest: Manifest;
  other: string;
  current?: "industries" | "integrations";
  children: React.ReactNode;
}) {
  const c = COPY[lang];
  const data = benchData(manifest, lang);
  return (
    <div className={`pb ${geist.variable} ${geistMono.variable}`} lang={lang} dir={c.dir}>
      <a className="skip-link" href="#main">{c.nav.skip}</a>
      <BenchNav c={c} at={HOME[lang]} cats={data.categories.length} other={other} current={current} />
      <main id="main">{children}</main>
      <BenchFooter c={c} at={HOME[lang]} />
      <BenchMotion data={data} words={c.script} />
    </div>
  );
}
