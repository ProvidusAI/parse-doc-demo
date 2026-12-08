import { BenchHomeRoute, benchHomeMetadata } from "@/components/bench/routes";

export const metadata = benchHomeMetadata("en");

export default function Page() {
  return <BenchHomeRoute lang="en" />;
}
