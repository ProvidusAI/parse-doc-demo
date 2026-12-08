import { HubRoute, hubMetadata } from "@/components/bench/routes";

export const metadata = hubMetadata("en");

export default function Page() {
  return <HubRoute lang="en" />;
}
