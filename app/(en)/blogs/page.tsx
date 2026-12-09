import { BlogsRoute, blogsMetadata } from "@/components/bench/landingRoutes";

export const revalidate = 60;   // the list follows Sanity within a minute

export const metadata = blogsMetadata("en");

export default function Page() {
  return <BlogsRoute lang="en" />;
}
