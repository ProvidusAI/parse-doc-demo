// The industry and integrations pages exist at /x and /ar/x; these render either, so route files stay short.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import { pageSeo, SITE_URL } from "@/lib/seo";
import { benchData } from "@/lib/bench";
import { loadManifest, loadResult } from "@/lib/manifest";
import type { ShowcaseResult } from "@/lib/types";
import BenchHome from "./BenchHome";
import BenchPage from "./BenchPage";
import { COPY } from "./copy";
import DatasetHome from "./DatasetHome";
import { LB_COPY } from "./leaderboardCopy";
import LeaderboardPage from "./LeaderboardPage";
import { CASES, type CaseStats } from "./useCases";
import { Integrations, WorkflowPage, WorkflowsHub } from "./Workflows";
import { INT_COPY, WF_COPY, WORKFLOWS, workflow } from "./workflowData";

const other = (lang: UiLang, path: string) => localePath(lang === "en" ? "ar" : "en", path);
/** A bench page's metadata: its title and lede, with canonical, hreflang and social card for `path`. */
export const meta = (lang: UiLang, path: string, title: string, description: string): Metadata => ({
  ...pageSeo(lang, path, `${title} · ProvidusBench`, description),
  icons: { icon: "/brand/logo-mono.png" },
});

export const hubMetadata = (lang: UiLang) => meta(lang, "/industries", WF_COPY[lang].hub.label, WF_COPY[lang].hub.lede);

export async function HubRoute({ lang }: { lang: UiLang }) {
  const manifest = await loadManifest();
  return (
    <BenchPage lang={lang} manifest={manifest} other={other(lang, "/industries")} current="industries">
      <WorkflowsHub lang={lang} manifest={manifest} />
    </BenchPage>
  );
}

export const workflowParams = () => WORKFLOWS.map((w) => ({ slug: w.slug }));

export function workflowMetadata(lang: UiLang, slug: string): Metadata {
  const w = workflow(slug);
  return w ? meta(lang, `/industries/${slug}`, w[lang].name, w[lang].lede) : {};
}

export async function WorkflowRoute({ lang, slug }: { lang: UiLang; slug: string }) {
  const flow = workflow(slug);
  if (!flow) notFound();
  const manifest = await loadManifest();
  // each use case's numbers come from its page's DocAI result
  const stats: Record<string, CaseStats> = {};
  for (const { page } of CASES[slug] ?? []) {
    const r = await loadResult(`/showcase/${page}/result.json`);
    if (r) stats[page] = caseStats(r);
  }
  return (
    <BenchPage lang={lang} manifest={manifest} other={other(lang, `/industries/${slug}`)} current="industries">
      <WorkflowPage lang={lang} manifest={manifest} flow={flow} stats={stats} />
    </BenchPage>
  );
}

export const caseStats = (r: ShowcaseResult): CaseStats => ({
  blocks: r.segments.length,
  tables: r.segments.filter((s) => s.type === "table").length,
  seconds: r.upload?.elapsedSeconds ?? null,
  model: r.upload?.ocrModel ?? null,
  fields: (r.schema?.fields ?? []).map((f) => f.name),
});

export const integrationsMetadata = (lang: UiLang) => meta(lang, "/integrations", INT_COPY[lang].label, INT_COPY[lang].lede);

export async function IntegrationsRoute({ lang }: { lang: UiLang }) {
  return (
    <BenchPage lang={lang} manifest={await loadManifest()} other={other(lang, "/integrations")} current="integrations">
      <Integrations lang={lang} />
    </BenchPage>
  );
}

export const leaderboardMetadata = (lang: UiLang) => meta(lang, "/leaderboard", LB_COPY[lang].page.label, LB_COPY[lang].page.lede);

export async function LeaderboardRoute({ lang }: { lang: UiLang }) {
  return (
    <BenchPage lang={lang} manifest={await loadManifest()} other={other(lang, "/leaderboard")} current="leaderboard">
      <LeaderboardPage lang={lang} />
    </BenchPage>
  );
}

const BENCH_HOME = {
  en: {
    title: "ProvidusBench — The benchmark for document parsing performance",
    description: "Compare document parsing systems across accuracy, structure, speed and cost on real Arabic and English pages.",
  },
  ar: {
    title: "ProvidusBench — المعيار المرجعي لأداء تحليل المستندات",
    description: "قارن أنظمة تحليل المستندات من حيث الدقة والبنية والسرعة والتكلفة على صفحات عربية وإنجليزية حقيقية.",
  },
};

export const benchHomeMetadata = (lang: UiLang): Metadata => ({
  ...pageSeo(lang, "/benchmarks", BENCH_HOME[lang].title, BENCH_HOME[lang].description),
  icons: { icon: "/brand/logo-mono.png" },
});

export async function BenchHomeRoute({ lang }: { lang: UiLang }) {
  return <BenchHome lang={lang} manifest={await loadManifest()} />;
}

export const datasetMetadata = (lang: UiLang): Metadata => ({
  ...pageSeo(lang, "/dataset", `${COPY[lang].dsPage.title} · ProvidusBench`, COPY[lang].dsPage.lede),
  icons: { icon: "/brand/logo-mono.png" },
});

/** The dataset page, with schema.org Dataset markup for the corpus (Google Dataset Search reads it). */
export async function DatasetRoute({ lang }: { lang: UiLang }) {
  const manifest = await loadManifest();
  const data = benchData(manifest, lang);
  const dataset = {
    "@context": "https://schema.org",
    "@type": "Dataset",
    name: "ProvidusBench",
    description: `${data.pages.length} real Arabic and English document pages in ${data.categories.length} categories, each with its document parser output (layout, text, tables and fields), used to compare document parsing systems on accuracy, structure, speed and cost.`,
    url: `${SITE_URL}${localePath(lang, "/dataset")}`,
    inLanguage: ["ar", "en"],
    isAccessibleForFree: true,
    creator: { "@type": "Organization", name: "ProvidusAI", url: SITE_URL },
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(dataset).replace(/</g, "\\u003c") }} />
      <DatasetHome lang={lang} manifest={manifest} />
    </>
  );
}
