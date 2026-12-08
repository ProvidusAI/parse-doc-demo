import { DatasetRoute, datasetMetadata } from "@/components/bench/routes";

export const metadata = datasetMetadata("ar");

export default function Page() {
  return <DatasetRoute lang="ar" />;
}
