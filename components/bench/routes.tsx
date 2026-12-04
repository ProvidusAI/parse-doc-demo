// The industry and integrations pages exist at /x and /ar/x; these render either, so route files stay short.
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { UiLang } from "@/lib/i18n";
import { localePath } from "@/lib/locale";
import { loadManifest, loadResult } from "@/lib/manifest";
import type { ShowcaseResult } from "@/lib/types";
import BenchPage from "./BenchPage";
import { LB_COPY } from "./leaderboardCopy";
import LeaderboardPage from "./LeaderboardPage";
import { CASES, type CaseStats } from "./useCases";
import { Integrations, WorkflowPage, WorkflowsHub } from "./Workflows";
import { INT_COPY, WF_COPY, WORKFLOWS, workflow } from "./workflowData";

const other = (lang: UiLang, path: string) => localePath(lang === "en" ? "ar" : "en", path);
const meta = (title: string, description: string): Metadata => ({ title: `${title} · ProvidusBench`, description, icons: { icon: "/brand/logo-mono.png" } });

export const hubMetadata = (lang: UiLang) => meta(WF_COPY[lang].hub.label, WF_COPY[lang].hub.lede);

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
  return w ? meta(w[lang].name, w[lang].lede) : {};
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

export const integrationsMetadata = (lang: UiLang) => meta(INT_COPY[lang].label, INT_COPY[lang].lede);

export async function IntegrationsRoute({ lang }: { lang: UiLang }) {
  return (
    <BenchPage lang={lang} manifest={await loadManifest()} other={other(lang, "/integrations")} current="integrations">
      <Integrations lang={lang} />
    </BenchPage>
  );
}

export const leaderboardMetadata = (lang: UiLang) => meta(LB_COPY[lang].page.label, LB_COPY[lang].page.lede);

export async function LeaderboardRoute({ lang }: { lang: UiLang }) {
  return (
    <BenchPage lang={lang} manifest={await loadManifest()} other={other(lang, "/leaderboard")} current="leaderboard">
      <LeaderboardPage lang={lang} />
    </BenchPage>
  );
}
