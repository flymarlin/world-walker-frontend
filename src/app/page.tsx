"use client";

import { useMemo, useState } from "react";
import { ChallengeCard } from "@/components/challenge/ChallengeCard";
import { HeroChallenge } from "@/components/challenge/HeroChallenge";
import { ErrorBanner } from "@/components/ui/ErrorBanner";
import { LoadingState } from "@/components/ui/LoadingState";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { getCurrentChallenge, useChallenges, useParticipation } from "@/hooks/use-challenges";
import { useChallengeActions } from "@/hooks/use-challenge-actions";
import { formatSteps } from "@/lib/money/format";

export default function HomePage() {
  const [notice, setNotice] = useState<string | null>(null);
  const challengesQuery = useChallenges();
  const currentChallenge = useMemo(() => getCurrentChallenge(challengesQuery.data), [challengesQuery.data]);
  const participationQuery = useParticipation(currentChallenge?.id ?? "");
  const participation = participationQuery.data ?? null;
  const actions = useChallengeActions(currentChallenge, participation);

  const availableChallenges = challengesQuery.data?.filter((challenge) => challenge.status !== "ACTIVE") ?? [];

  const handleSubmit = async () => {
    const result = await actions.submitTodaysSteps.mutateAsync();
    setNotice(`${formatSteps(result.stepCount)} steps submitted. Review status: ${result.reviewStatus}.`);
  };

  if (challengesQuery.isLoading) {
    return <LoadingState label="Loading challenges" />;
  }

  if (challengesQuery.isError) {
    return (
      <div className="space-y-lg px-base py-lg">
        <ErrorBanner message="Challenges could not be loaded." />
      </div>
    );
  }

  return (
    <div>
      <HeroChallenge challenge={currentChallenge} participation={participation} pending={actions.pending} onSubmit={handleSubmit} />

      <section id="available-challenges" className="space-y-lg px-base py-lg">
        {notice ? (
          <div className="rounded-lg border border-hairline bg-surface-soft p-base">
            <p className="caption text-body">{notice}</p>
          </div>
        ) : null}

        {actions.submitTodaysSteps.isError ? <ErrorBanner message={actions.submitTodaysSteps.error.message} /> : null}

        <div>
          <p className="caption text-muted">Available</p>
          <h2 className="display-section mt-xs">Challenges</h2>
          <p className="body-md mt-xs text-body">
            Stakes, possible return, and failure loss are shown before each action. Current active pool count:
            {" "}
            <NumberDisplay>{challengesQuery.data?.length ?? 0}</NumberDisplay>
          </p>
        </div>

        <div className="space-y-base">
          {availableChallenges.map((challenge) => (
            <ChallengeCard key={challenge.id} challenge={challenge} />
          ))}
        </div>
      </section>
    </div>
  );
}
