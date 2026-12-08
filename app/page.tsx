import ProvidusAiHome from "@/components/providusai/ProvidusAiHome";
import { paiMetadata, paiCounts } from "@/components/providusai/route";

export const metadata = paiMetadata("en");

export default async function Page() {
  return <ProvidusAiHome lang="en" {...await paiCounts()} />;
}
