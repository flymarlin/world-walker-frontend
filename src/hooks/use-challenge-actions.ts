"use client";

import { useMutation, useQueryClient } from "@tanstack/react-query";
import type { Challenge, Participation } from "@/lib/domain";
import { submitSteps } from "@/lib/api/client";
import { createHealthDataProvider } from "@/lib/health/provider";
import { sendClaimTransaction, sendStakeTransaction, walletAuth } from "@/lib/minikit/client";
import { useAppStore } from "@/lib/store";
import { todayIsoDate } from "@/lib/utils";
import { verifyWorldId } from "@/lib/worldid/client";

type SubmitActionResult = {
  stepCount: number;
  reviewStatus: "CLEAR" | "FLAGGED" | "PENDING";
};

function joinedParticipation(challenge: Challenge): Participation {
  return {
    challengeId: challenge.id,
    status: "JOINED",
    achievedDays: 0,
    requiredDays: challenge.requiredDays,
    submittedToday: false,
    stakeAmountUsdc: challenge.stakeAmountUsdc,
    claimAmountUsdc: 0n,
    forfeitedAmountUsdc: challenge.stakeAmountUsdc
  };
}

export function useChallengeActions(challenge: Challenge | null, participation: Participation | null) {
  const queryClient = useQueryClient();
  const setWorldIdVerified = useAppStore((state) => state.setWorldIdVerified);
  const setWalletAddress = useAppStore((state) => state.setWalletAddress);
  const setParticipation = useAppStore((state) => state.setParticipation);

  const ensureIdentityAndWallet = async () => {
    const verification = await verifyWorldId();
    setWorldIdVerified(verification.nullifier_hash);

    const wallet = await walletAuth();
    setWalletAddress(wallet.address);
  };

  const stakeAndJoin = useMutation({
    mutationFn: async () => {
      if (!challenge) {
        throw new Error("Challenge not found.");
      }

      await ensureIdentityAndWallet();
      await sendStakeTransaction(challenge.id, challenge.stakeAmountUsdc);
      const nextParticipation = joinedParticipation(challenge);
      setParticipation(nextParticipation);
      return nextParticipation;
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["participation"] });
    }
  });

  const submitTodaysSteps = useMutation<SubmitActionResult>({
    mutationFn: async () => {
      if (!challenge || !participation) {
        throw new Error("Join the challenge before submitting steps.");
      }

      await ensureIdentityAndWallet();

      const date = todayIsoDate();
      const provider = createHealthDataProvider(challenge.id);
      const read = await provider.readStepsForDate(date);

      if (!read) {
        throw new Error("No step data was available for today.");
      }

      const response = await submitSteps({
        challengeId: challenge.id,
        date,
        stepCount: read.stepCount,
        sourceMetadata: read.sourceMetadata
      });

      const achievedToday = read.stepCount >= challenge.dailyGoalSteps && response.reviewStatus !== "FLAGGED";
      const nextParticipation: Participation = {
        ...participation,
        achievedDays: participation.submittedToday
          ? participation.achievedDays
          : Math.min(challenge.requiredDays, participation.achievedDays + (achievedToday ? 1 : 0)),
        submittedToday: true,
        status: participation.status === "NOT_JOINED" ? "JOINED" : participation.status
      };

      setParticipation(nextParticipation);

      return {
        stepCount: read.stepCount,
        reviewStatus: response.reviewStatus
      };
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["participation"] });
    }
  });

  const claimPrize = useMutation({
    mutationFn: async () => {
      if (!challenge || !participation) {
        throw new Error("Challenge not found.");
      }

      await ensureIdentityAndWallet();
      await sendClaimTransaction(challenge.id);
      setParticipation({ ...participation, status: "WON" });
    },
    onSuccess: async () => {
      await queryClient.invalidateQueries({ queryKey: ["participation"] });
      await queryClient.invalidateQueries({ queryKey: ["challenge-resolution"] });
    }
  });

  return {
    stakeAndJoin,
    submitTodaysSteps,
    claimPrize,
    pending: stakeAndJoin.isPending || submitTodaysSteps.isPending || claimPrize.isPending
  };
}
