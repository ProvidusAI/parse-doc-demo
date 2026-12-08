import { BlogRoute, blogMetadata, blogParams } from "@/components/bench/landingRoutes";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = blogParams;
export const generateMetadata = async ({ params }: Props) => blogMetadata("en", (await params).id);

export default async function Page({ params }: Props) {
  return <BlogRoute lang="en" id={(await params).id} />;
}
