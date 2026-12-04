import { LeaderboardRoute, leaderboardMetadata } from "@/components/bench/routes";

export const metadata = leaderboardMetadata("en");

export default function Page() {
  return <LeaderboardRoute lang="en" />;
}
