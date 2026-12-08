import type { UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import type { BenchCopy } from "./copy";
import "./bench.css";

export { geist, geistMono } from "./fonts";

/** `at` is where the homepage's sections are: "" on the homepage itself, its address ("/" or "/ar") anywhere else. */
interface Props {
  c: BenchCopy;
  at: string;
}

/** Every "Leaderboard" link opens the board on the leaderboard page. */
export const lbHref = (lang: UiLang) => `${localePath(lang, "/leaderboard")}#board`;

export function BenchFooter({ c, at }: Props) {
  const f = c.footer;
  const s = `${at}#`;
  return (
    <footer className="container">
      <div className="foot">
        <div>
          <p className="foot__lede">{f.lede}</p>
          {/* the purple ProvidusAI wordmark, as in the ProvidusAI homepage's footer */}
          <div className="wordmark" dir="ltr" role="img" aria-label="ProvidusAI">
            <img className="wordmark__mark" src="/providus-ai/foot-wordmark.png" alt="" width="313.837" height="84.56" />
            <img className="wordmark__div" src="/providus-ai/foot-divider.svg" alt="" width="2.67885" height="70.412" />
            <img className="wordmark__ai" src="/providus-ai/foot-ai.svg" alt="" width="51.0334" height="38.4715" />
          </div>
        </div>
        <div>
          <h4>{f.benchmark}</h4>
          <ul>
            <li><a href={lbHref(c.lang)}>{c.nav.leaderboard}</a></li>
            <li><a href={`${s}metrics`}>{c.nav.metrics}</a></li>
            <li><a href={`${s}categories`}>{c.nav.categories}</a></li>
            <li><a href={`${s}methodology`}>{c.nav.methodology}</a></li>
            <li><a href={`${s}dataset`}>{c.nav.dataset}</a></li>
            <li><a href={localePath(c.lang, "/industries")}>{c.nav.industries}</a></li>
            <li><a href={localePath(c.lang, "/integrations")}>{c.nav.integrations}</a></li>
          </ul>
        </div>
        <div>
          <h4>{f.providus}</h4>
          <ul>
            <li><a href={localePath(c.lang, "/pricing")}>{f.pricing}</a></li>
            <li><a href={localePath(c.lang, "/case-studies")}>{f.caseStudies}</a></li>
            <li><a href={localePath(c.lang, "/blogs")}>{f.blog}</a></li>
            <li><a href="https://docs.providus.ai/introduction" target="_blank" rel="noopener">{f.docs} ↗</a></li>
            <li><a href="https://platform.providus.ai/" target="_blank" rel="noopener">{f.try} ↗</a></li>
            <li><a href="https://providus.ai/#cta-contact" target="_blank" rel="noopener">{f.talk} ↗</a></li>
          </ul>
        </div>
      </div>
      <div className="legal"><span dir="ltr">© 2026 Providus · ProvidusBench</span><span>{f.note}</span></div>
    </footer>
  );
}
