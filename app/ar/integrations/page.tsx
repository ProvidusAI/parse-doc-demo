import { IntegrationsRoute, integrationsMetadata } from "@/components/bench/routes";

export const metadata = integrationsMetadata("ar");

export default function Page() {
  return <IntegrationsRoute lang="ar" />;
}
