import { IntegrationsRoute, integrationsMetadata } from "@/components/bench/routes";

export const metadata = integrationsMetadata("en");

export default function Page() {
  return <IntegrationsRoute lang="en" />;
}
