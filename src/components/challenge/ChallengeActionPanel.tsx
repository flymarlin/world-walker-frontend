import { ArrowRight, CheckCircle2, CircleDollarSign, ShieldAlert } from "lucide-react";
import { BadgePill } from "@/components/ui/BadgePill";
import { Card } from "@/components/ui/Card";
import { Metric } from "@/components/ui/Metric";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { PillButton, PillLink } from "@/components/ui/PillButton";
import type { Challenge, Participation } from "@/lib/domain";
import { formatUsdc } from "@/lib/money/format";
import { participationStatusLabel } from "@/lib/status";

export type ChallengeActionPanelProps = {
  challenge: Challenge;
  participation: Participation;
  pending?: boolean;
  onJoin: () => void;
  onSubmitSteps: () => void;
  onClaim: () => void;
};

export function ChallengeActionPanel({
  challenge,
  participation,
  pending = false,
  onJoin,
  onSubmitSteps,
  onClaim
}: ChallengeActionPanelProps) {
  const lossAmount = participation.forfeitedAmountUsdc || challenge.stakeAmountUsdc;
  const potentialReturn = participation.claimAmountUsdc || challenge.stakeAmountUsdc;

  if (participation.status === "WON") {
    return (
      <Card className="space-y-base bg-surface-dark text-white">
        <div className="flex items-center gap-sm">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
            <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-semantic-up" />
          </span>
          <div>
            <BadgePill className="bg-white/10 text-white">Won</BadgePill>
            <h2 className="display-section mt-xs text-white">Claim is open</h2>
          </div>
        </div>
        <p className="body-md text-muted-soft">Your stake and prize share are ready. The amount below is the claimable value before any future on-chain fees.</p>
        <Metric label="Claim amount" value={formatUsdc(participation.claimAmountUsdc)} valueClassName="text-semantic-up" />
        <Metric label="Failure loss avoided" value={formatUsdc(lossAmount, { sign: "minus" })} valueClassName="text-semantic-down" />
        <PillButton size="cta" className="w-full" onClick={onClaim} disabled={pending}>
          Claim my prize
        </PillButton>
      </Card>
    );
  }

  if (participation.status === "LOST") {
    return (
      <Card className="space-y-base">
        <div className="flex items-center gap-sm">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-strong">
            <ShieldAlert aria-hidden="true" className="h-5 w-5 text-semantic-down" />
          </span>
          <div>
            <BadgePill>Lost</BadgePill>
            <h2 className="display-section mt-xs">Challenge closed</h2>
          </div>
        </div>
        <p className="body-md text-body">The required step days were not met. The forfeited amount is shown explicitly.</p>
        <Metric label="Forfeited" value={formatUsdc(lossAmount, { sign: "minus" })} valueClassName="text-semantic-down" />
        <Metric label="Claim amount" value={formatUsdc(0n)} />
        <PillLink href="/" size="cta" variant="secondary" className="w-full">
          View another challenge
          <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </PillLink>
      </Card>
    );
  }

  if (participation.status === "PENDING_REVIEW" || challenge.status === "PENDING_REVIEW") {
    return (
      <Card className="space-y-base">
        <div className="flex items-center gap-sm">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-strong">
            <CircleDollarSign aria-hidden="true" className="h-5 w-5 text-muted" />
          </span>
          <div>
            <BadgePill>Pending review</BadgePill>
            <h2 className="display-section mt-xs">Resolution pending</h2>
          </div>
        </div>
        <p className="body-md text-body">Step evidence is being reviewed. Claiming stays disabled until the backend resolution is final.</p>
        <Metric label="Stake locked" value={formatUsdc(challenge.stakeAmountUsdc)} />
        <Metric label="If failed" value={formatUsdc(lossAmount, { sign: "minus" })} valueClassName="text-semantic-down" />
        <PillButton size="cta" className="w-full" disabled>
          Pending review
        </PillButton>
      </Card>
    );
  }

  if (participation.status === "JOINED") {
    return (
      <Card className="space-y-base">
        <div className="flex items-center justify-between gap-base">
          <div>
            <BadgePill>{participationStatusLabel(participation.status)}</BadgePill>
            <h2 className="display-section mt-xs">Daily progress</h2>
          </div>
          <NumberDisplay className="text-ink">{participation.achievedDays} / {participation.requiredDays}</NumberDisplay>
        </div>
        <div className="grid grid-cols-2 gap-base">
          <Metric label="Your stake" value={formatUsdc(challenge.stakeAmountUsdc)} />
          <Metric label="If achieved" value={formatUsdc(potentialReturn)} valueClassName="text-semantic-up" />
          <Metric label="If failed" value={formatUsdc(lossAmount, { sign: "minus" })} valueClassName="text-semantic-down" />
          <Metric label="Days achieved" value={`${participation.achievedDays} / ${participation.requiredDays}`} />
        </div>
        <PillButton size="cta" className="w-full" onClick={onSubmitSteps} disabled={pending || participation.submittedToday}>
          {participation.submittedToday ? "Steps submitted today" : "Submit today's steps"}
        </PillButton>
      </Card>
    );
  }

  return (
    <Card className="space-y-base">
      <div>
        <BadgePill>{participationStatusLabel(participation.status)}</BadgePill>
        <h2 className="display-section mt-xs">Join with explicit risk</h2>
      </div>
      <p className="body-md text-body">Your stake is locked for the challenge. If you do not meet the goal, the amount below can be forfeited.</p>
      <div className="grid grid-cols-2 gap-base">
        <Metric label="Your stake" value={formatUsdc(challenge.stakeAmountUsdc)} />
        <Metric label="If achieved" value={formatUsdc(challenge.stakeAmountUsdc)} valueClassName="text-semantic-up" />
        <Metric label="If failed" value={formatUsdc(challenge.stakeAmountUsdc, { sign: "minus" })} valueClassName="text-semantic-down" />
        <Metric label="Est. max pool" value={formatUsdc(challenge.estimatedPrizePoolUsdc)} />
      </div>
      <PillButton size="cta" className="w-full" onClick={onJoin} disabled={pending || challenge.status !== "OPEN"}>
        {`Stake ${formatUsdc(challenge.stakeAmountUsdc)} & Join`}
      </PillButton>
    </Card>
  );
}
