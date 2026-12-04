import { CaseStudiesRoute, caseStudiesMetadata } from "@/components/bench/landingRoutes";

export const metadata = caseStudiesMetadata("ar");

export default function Page() {
  return <CaseStudiesRoute lang="ar" />;
}
