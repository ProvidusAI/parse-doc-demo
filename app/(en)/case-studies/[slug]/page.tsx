import { CaseStudyRoute, caseStudyMetadata, caseStudyParams } from "@/components/bench/landingRoutes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = caseStudyParams;
export const generateMetadata = async ({ params }: Props) => caseStudyMetadata("en", (await params).slug);

export default async function Page({ params }: Props) {
  return <CaseStudyRoute lang="en" slug={(await params).slug} />;
}
