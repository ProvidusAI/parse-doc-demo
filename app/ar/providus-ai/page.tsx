import ProvidusAiHome from "@/components/providusai/ProvidusAiHome";
import { paiMetadata, paiCounts } from "@/components/providusai/route";

export const metadata = paiMetadata("ar");

export default async function Page() {
  return <ProvidusAiHome lang="ar" {...await paiCounts()} />;
}
