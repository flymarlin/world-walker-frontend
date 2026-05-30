"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ChallengeActionPanel } from "@/components/challenge/ChallengeActionPanel";
import { ChallengeOverview } from "@/components/challenge/ChallengeOverview";
import { BadgePill } from "@/components/ui/BadgePill";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { LoadingState } from "@/components/ui/LoadingState";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { useChallenge, useParticipation } from "@/hooks/use-challenges";
import { useChallengeActions } from "@/hooks/use-challenge-actions";
import { useResolution } from "@/hooks/use-resolution";
import { formatSteps, formatUsdc } from "@/lib/money/format";
import { challengeStatusLabel } from "@/lib/status";

export default function ChallengeDetailPage() {
  const params = useParams<{ id: string }>();
  const challengeId = params.id;
  const [notice, setNotice] = useState<string | null>(null);

  const challengeQuery = useChallenge(challengeId);
  const participationQuery = useParticipation(challengeId);
  const resolutionQuery = useResolution(challengeId);
  const challenge = challengeQuery.data ?? null;
  const participation = participationQuery.data ?? null;
  const actions = useChallengeActions(challenge, participation);

  const handleJoin = async () => {
    await actions.stakeAndJoin.mutateAsync();
    setNotice(`Stake submitted. Your at-risk amount is ${challenge ? formatUsdc(challenge.stakeAmountUsdc) : "set"}.`);
  };

  const handleSubmit = async () => {
    const result = await actions.submitTodaysSteps.mutateAsync();
    setNotice(`${formatSteps(result.stepCount)} steps submitted. Review status: ${result.reviewStatus}.`);
  };

  const handleClaim = async () => {
    await actions.claimPrize.mutateAsync();
    setNotice("Claim transaction stub completed.");
  };

  if (challengeQuery.isLoading || participationQuery.isLoading) {
    return <LoadingState label="Loading challenge" />;
  }

  if (!challenge || !participation) {
    return (
      <div className="space-y-lg px-base py-lg">
        <ErrorBanner message="Challenge not found." />
      </div>
    );
  }

  return (
    <div className="space-y-lg px-base py-lg">
      <header className="space-y-base">
        <Link href="/" className="inline-flex min-h-[44px] items-center gap-xs rounded-pill text-[16px] font-semibold text-primary">
          <ArrowLeft aria-hidden="true" className="h-4 w-4" />
          Back
        </Link>
        <div className="flex items-start justify-between gap-base">
          <div>
            <p className="caption text-muted">Challenge</p>
            <h1 className="display-hero mt-xs text-ink">{challenge.name}</h1>
          </div>
          <BadgePill>{challengeStatusLabel(challenge.status)}</BadgePill>
        </div>
        <p className="body-md text-body">{challenge.summary}</p>
      </header>

      {notice ? (
        <div className="rounded-lg border border-hairline bg-surface-soft p-base">
          <p className="caption text-body">{notice}</p>
        </div>
      ) : null}

      {actions.stakeAndJoin.isError ? <ErrorBanner message={actions.stakeAndJoin.error.message} /> : null}
      {actions.submitTodaysSteps.isError ? <ErrorBanner message={actions.submitTodaysSteps.error.message} /> : null}
      {actions.claimPrize.isError ? <ErrorBanner message={actions.claimPrize.error.message} /> : null}

      <ChallengeOverview challenge={challenge} />

      <ChallengeActionPanel
        challenge={challenge}
        participation={participation}
        pending={actions.pending}
        onJoin={handleJoin}
        onSubmitSteps={handleSubmit}
        onClaim={handleClaim}
      />

      {resolutionQuery.data ? (
        <section className="rounded-lg border border-hairline bg-canvas p-base">
          <p className="caption text-muted">Backend resolution</p>
          <div className="mt-xs grid grid-cols-2 gap-base">
            <div>
              <p className="caption text-muted">Status</p>
              <p className="title-md text-ink">{resolutionQuery.data.status}</p>
            </div>
            <div>
              <p className="caption text-muted">Claim</p>
              <NumberDisplay className={resolutionQuery.data.claimAmountUsdc > 0n ? "text-semantic-up" : "text-ink"}>
                {formatUsdc(resolutionQuery.data.claimAmountUsdc)}
              </NumberDisplay>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
