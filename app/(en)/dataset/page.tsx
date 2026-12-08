import type { Metadata } from "next";
import DatasetHome from "@/components/bench/DatasetHome";
import { loadManifest } from "@/lib/manifest";

export const metadata: Metadata = { title: "Dataset · ProvidusBench", icons: { icon: "/brand/logo-mono.png" } };

export default async function Dataset() {
  return <DatasetHome manifest={await loadManifest()} />;
}
