import { WorkflowRoute, workflowMetadata, workflowParams } from "@/components/bench/routes";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = workflowParams;
export const generateMetadata = async ({ params }: Props) => workflowMetadata("en", (await params).slug);

export default async function Page({ params }: Props) {
  return <WorkflowRoute lang="en" slug={(await params).slug} />;
}
