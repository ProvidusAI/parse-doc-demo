import { BlogRoute, blogMetadata, blogParams } from "@/components/bench/landingRoutes";

type Props = { params: Promise<{ id: string }> };

export const revalidate = 60;   // new and edited posts from Sanity show within a minute
export const generateStaticParams = blogParams;
export const generateMetadata = async ({ params }: Props) => blogMetadata("ar", (await params).id);

export default async function Page({ params }: Props) {
  return <BlogRoute lang="ar" id={(await params).id} />;
}
