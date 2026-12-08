import { CaseStudiesRoute, caseStudiesMetadata } from "@/components/bench/landingRoutes";

export const metadata = caseStudiesMetadata("en");

export default function Page() {
  return <CaseStudiesRoute lang="en" />;
}
