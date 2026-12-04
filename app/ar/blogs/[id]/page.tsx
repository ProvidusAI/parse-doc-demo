import { BlogRoute, blogMetadata, blogParams } from "@/components/bench/landingRoutes";

type Props = { params: Promise<{ id: string }> };

export const dynamicParams = false;
export const generateStaticParams = blogParams;
export const generateMetadata = async ({ params }: Props) => blogMetadata("ar", (await params).id);

export default async function Page({ params }: Props) {
  return <BlogRoute lang="ar" id={(await params).id} />;
}
