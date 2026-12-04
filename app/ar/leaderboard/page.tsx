import { LeaderboardRoute, leaderboardMetadata } from "@/components/bench/routes";

export const metadata = leaderboardMetadata("ar");

export default function Page() {
  return <LeaderboardRoute lang="ar" />;
}
