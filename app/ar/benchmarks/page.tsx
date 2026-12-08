import { BenchHomeRoute, benchHomeMetadata } from "@/components/bench/routes";

export const metadata = benchHomeMetadata("ar");

export default function Page() {
  return <BenchHomeRoute lang="ar" />;
}
