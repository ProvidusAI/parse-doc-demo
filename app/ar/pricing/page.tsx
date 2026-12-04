import { PricingRoute, pricingMetadata } from "@/components/bench/landingRoutes";

export const metadata = pricingMetadata("ar");

export default function Page() {
  return <PricingRoute lang="ar" />;
}
