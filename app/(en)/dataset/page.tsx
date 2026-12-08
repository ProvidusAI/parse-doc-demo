import { DatasetRoute, datasetMetadata } from "@/components/bench/routes";

export const metadata = datasetMetadata("en");

export default function Page() {
  return <DatasetRoute lang="en" />;
}
