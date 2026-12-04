import { PricingRoute, pricingMetadata } from "@/components/bench/landingRoutes";

export const metadata = pricingMetadata("en");

export default function Page() {
  return <PricingRoute lang="en" />;
}
