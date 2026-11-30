import { WorkflowRoute, workflowMetadata, workflowParams } from "@/components/bench/routes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = workflowParams;
export const generateMetadata = async ({ params }: Props) => workflowMetadata("ar", (await params).slug);

export default async function Page({ params }: Props) {
  return <WorkflowRoute lang="ar" slug={(await params).slug} />;
}
