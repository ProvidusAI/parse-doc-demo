import { HubRoute, hubMetadata } from "@/components/bench/routes";

export const metadata = hubMetadata("ar");

export default function Page() {
  return <HubRoute lang="ar" />;
}
