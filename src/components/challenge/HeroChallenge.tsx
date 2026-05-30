import { CheckCircle2, Clock3 } from "lucide-react";
import { Card } from "@/components/ui/Card";
import { Metric } from "@/components/ui/Metric";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { PillButton, PillLink } from "@/components/ui/PillButton";
import type { Challenge, Participation } from "@/lib/domain";
import { formatUsdc } from "@/lib/money/format";

type HeroChallengeProps = {
  challenge: Challenge | null;
  participation: Participation | null;
  pending?: boolean;
  onSubmit: () => void;
};

export function HeroChallenge({ challenge, participation, pending = false, onSubmit }: HeroChallengeProps) {
  if (!challenge) {
    return (
      <section className="bg-surface-dark px-base py-lg text-white">
        <div className="space-y-lg">
          <div>
            <p className="caption text-muted-soft">World Walker</p>
            <h1 className="display-hero mt-xs">Start a new challenge</h1>
            <p className="body-md mt-sm text-muted-soft">Choose a clear stake, submit verified steps, and keep the downside visible before you join.</p>
          </div>
          <PillLink href="#available-challenges" size="cta" className="w-full">
            Browse challenges
          </PillLink>
        </div>
      </section>
    );
  }

  return (
    <section className="bg-surface-dark px-base py-lg text-white">
      <div className="space-y-lg">
        <div>
          <p className="caption text-muted-soft">Active challenge</p>
          <h1 className="display-hero mt-xs">{challenge.name}</h1>
          <p className="body-md mt-sm text-muted-soft">{challenge.summary}</p>
        </div>

        <Card dark className="space-y-base border border-white/10 p-md">
          <div className="flex items-start justify-between gap-base">
            <div>
              <p className="caption text-muted-soft">Your position</p>
              <NumberDisplay as="div" className="mt-xxs text-white">
                {participation ? `${participation.achievedDays} / ${participation.requiredDays} days` : "Not joined"}
              </NumberDisplay>
            </div>
            <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10">
              {participation?.submittedToday ? <CheckCircle2 aria-hidden="true" className="h-5 w-5 text-semantic-up" /> : <Clock3 aria-hidden="true" className="h-5 w-5 text-muted-soft" />}
            </span>
          </div>

          <div className="grid grid-cols-2 gap-base">
            <Metric label="Stake at risk" value={formatUsdc(challenge.stakeAmountUsdc)} valueClassName="text-white" />
            <Metric label="If achieved" value={formatUsdc(participation?.claimAmountUsdc ?? challenge.stakeAmountUsdc)} valueClassName="text-semantic-up" />
            <Metric label="If failed" value={formatUsdc(participation?.forfeitedAmountUsdc ?? challenge.stakeAmountUsdc, { sign: "minus" })} valueClassName="text-semantic-down" />
            <Metric label="Days left" value="2" valueClassName="text-white" />
          </div>

          <PillButton size="cta" className="w-full" onClick={onSubmit} disabled={pending || !participation || participation.submittedToday}>
            {participation?.submittedToday ? "Steps submitted today" : "Submit today's steps"}
          </PillButton>
        </Card>
      </div>
    </section>
  );
}
