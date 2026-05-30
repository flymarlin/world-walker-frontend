"use client";

import { useQuery } from "@tanstack/react-query";
import { contractReader } from "@/lib/contract/client";
import type { Challenge, Participation } from "@/lib/domain";
import { mockChallenges } from "@/lib/mock-data";
import { useAppStore } from "@/lib/store";

export function useChallenges() {
  return useQuery({
    queryKey: ["challenges"],
    queryFn: async () => mockChallenges
  });
}

export function useChallenge(challengeId: string) {
  return useQuery({
    queryKey: ["challenge", challengeId],
    queryFn: async () => contractReader.getChallenge(challengeId),
    enabled: Boolean(challengeId)
  });
}

export function useParticipation(challengeId: string) {
  const walletAddress = useAppStore((state) => state.walletAddress);
  const override = useAppStore((state) => state.participationOverrides[challengeId]);

  return useQuery<Participation>({
    queryKey: ["participation", challengeId, walletAddress],
    queryFn: async () => contractReader.getParticipation(challengeId, walletAddress ?? "0x0"),
    enabled: Boolean(challengeId),
    select: (participation) => override ?? participation
  });
}

export function getCurrentChallenge(challenges: Challenge[] | undefined): Challenge | null {
  return challenges?.find((challenge) => challenge.status === "ACTIVE") ?? null;
}
