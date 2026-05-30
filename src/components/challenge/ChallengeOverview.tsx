import { BadgePill } from "@/components/ui/BadgePill";
import { Card } from "@/components/ui/Card";
import { Metric } from "@/components/ui/Metric";
import type { Challenge } from "@/lib/domain";
import { formatSteps, formatUsdc } from "@/lib/money/format";
import { challengeStatusLabel } from "@/lib/status";

export function ChallengeOverview({ challenge }: { challenge: Challenge }) {
  return (
    <Card className="space-y-base p-md">
      <div className="flex items-start justify-between gap-base">
        <div>
          <p className="caption text-muted">Overview</p>
          <h2 className="display-section mt-xs">Challenge terms</h2>
        </div>
        <BadgePill>{challengeStatusLabel(challenge.status)}</BadgePill>
      </div>

      <div className="grid grid-cols-2 gap-base">
        <Metric label="Stake" value={formatUsdc(challenge.stakeAmountUsdc)} />
        <Metric label="Period" value={`${challenge.durationDays} days`} />
        <Metric label="Daily goal" value={`${formatSteps(challenge.dailyGoalSteps)} steps`} />
        <Metric label="Required days" value={`${challenge.requiredDays} days`} />
        <Metric label="Participants" value={challenge.participants} />
        <Metric label="Est. prize pool" value={formatUsdc(challenge.estimatedPrizePoolUsdc)} />
      </div>
    </Card>
  );
}
