import { CaseStudyRoute, caseStudyMetadata, caseStudyParams } from "@/components/bench/landingRoutes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = caseStudyParams;
export const generateMetadata = async ({ params }: Props) => caseStudyMetadata("ar", (await params).slug);

export default async function Page({ params }: Props) {
  return <CaseStudyRoute lang="ar" slug={(await params).slug} />;
}
