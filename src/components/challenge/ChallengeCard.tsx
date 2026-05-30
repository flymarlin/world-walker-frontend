import { ArrowRight, Footprints } from "lucide-react";
import { BadgePill } from "@/components/ui/BadgePill";
import { Card } from "@/components/ui/Card";
import { Metric } from "@/components/ui/Metric";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { PillLink } from "@/components/ui/PillButton";
import type { Challenge } from "@/lib/domain";
import { formatSteps, formatUsdc } from "@/lib/money/format";
import { challengeStatusLabel } from "@/lib/status";

export function ChallengeCard({ challenge }: { challenge: Challenge }) {
  return (
    <Card className="space-y-base p-md">
      <div className="flex items-start justify-between gap-base">
        <div className="min-w-0">
          <div className="mb-xs flex items-center gap-xs">
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-strong text-primary">
              <Footprints aria-hidden="true" className="h-4 w-4" />
            </span>
            <BadgePill>{challengeStatusLabel(challenge.status)}</BadgePill>
          </div>
          <h2 className="title-md text-ink">{challenge.name}</h2>
          <p className="caption mt-xxs text-body">{challenge.summary}</p>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-base">
        <Metric label="Stake" value={formatUsdc(challenge.stakeAmountUsdc)} />
        <Metric label="Max pool" value={formatUsdc(challenge.estimatedPrizePoolUsdc)} />
        <Metric label="Goal" value={`${formatSteps(challenge.dailyGoalSteps)} steps`} />
        <Metric label="Period" value={`${challenge.durationDays} days`} />
      </div>

      <div className="flex items-center justify-between border-t border-hairline pt-base">
        <div>
          <p className="caption text-muted">Participants</p>
          <NumberDisplay className="text-ink">{challenge.participants}</NumberDisplay>
        </div>
        <PillLink href={`/challenges/${challenge.id}`} variant="secondary">
          View details
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </PillLink>
      </div>
    </Card>
  );
}
