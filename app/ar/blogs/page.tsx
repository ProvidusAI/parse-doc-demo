import { BlogsRoute, blogsMetadata } from "@/components/bench/landingRoutes";

export const metadata = blogsMetadata("ar");

export default function Page() {
  return <BlogsRoute lang="ar" />;
}
