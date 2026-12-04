import { BlogsRoute, blogsMetadata } from "@/components/bench/landingRoutes";

export const metadata = blogsMetadata("en");

export default function Page() {
  return <BlogsRoute lang="en" />;
}
