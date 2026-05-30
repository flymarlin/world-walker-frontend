import type { Challenge, Participation, ParticipationHistoryItem, Resolution } from "@/lib/domain";
import { usdc } from "@/lib/money/format";

export const mockChallenges: Challenge[] = [
  {
    id: "tokyo-10k-may",
    name: "Tokyo 10K Week",
    status: "ACTIVE",
    summary: "Walk 10,000 steps on 5 of 7 days. Your stake is at risk until resolution.",
    stakeAmountUsdc: usdc(25),
    durationDays: 7,
    dailyGoalSteps: 10000,
    requiredDays: 5,
    participants: 128,
    estimatedPrizePoolUsdc: usdc(3200),
    startsAt: "2026-05-26",
    endsAt: "2026-06-01"
  },
  {
    id: "weekend-8k",
    name: "Weekend 8K",
    status: "OPEN",
    summary: "Two focused days. Hit 8,000 steps both days to stay eligible.",
    stakeAmountUsdc: usdc(10),
    durationDays: 2,
    dailyGoalSteps: 8000,
    requiredDays: 2,
    participants: 64,
    estimatedPrizePoolUsdc: usdc(640),
    startsAt: "2026-06-06",
    endsAt: "2026-06-07"
  },
  {
    id: "steady-five",
    name: "Steady Five",
    status: "OPEN",
    summary: "A calmer five-day challenge with a lower daily target and clear downside.",
    stakeAmountUsdc: usdc(15),
    durationDays: 5,
    dailyGoalSteps: 7500,
    requiredDays: 4,
    participants: 92,
    estimatedPrizePoolUsdc: usdc(1380),
    startsAt: "2026-06-10",
    endsAt: "2026-06-14"
  },
  {
    id: "spring-resolution",
    name: "Spring Resolution",
    status: "ENDED",
    summary: "Completed challenge. Resolution is available for eligible participants.",
    stakeAmountUsdc: usdc(20),
    durationDays: 7,
    dailyGoalSteps: 9000,
    requiredDays: 5,
    participants: 101,
    estimatedPrizePoolUsdc: usdc(2020),
    startsAt: "2026-05-10",
    endsAt: "2026-05-16"
  },
  {
    id: "review-window",
    name: "Review Window",
    status: "PENDING_REVIEW",
    summary: "Submitted steps are under review before claim eligibility is finalized.",
    stakeAmountUsdc: usdc(12),
    durationDays: 3,
    dailyGoalSteps: 8500,
    requiredDays: 3,
    participants: 48,
    estimatedPrizePoolUsdc: usdc(576),
    startsAt: "2026-05-22",
    endsAt: "2026-05-24"
  }
];

export const mockParticipations: Record<string, Participation> = {
  "tokyo-10k-may": {
    challengeId: "tokyo-10k-may",
    status: "JOINED",
    achievedDays: 3,
    requiredDays: 5,
    submittedToday: false,
    stakeAmountUsdc: usdc(25),
    claimAmountUsdc: usdc(37.5),
    forfeitedAmountUsdc: usdc(25)
  },
  "spring-resolution": {
    challengeId: "spring-resolution",
    status: "WON",
    achievedDays: 6,
    requiredDays: 5,
    submittedToday: true,
    stakeAmountUsdc: usdc(20),
    claimAmountUsdc: usdc(31.2),
    forfeitedAmountUsdc: usdc(20)
  },
  "review-window": {
    challengeId: "review-window",
    status: "PENDING_REVIEW",
    achievedDays: 3,
    requiredDays: 3,
    submittedToday: true,
    stakeAmountUsdc: usdc(12),
    claimAmountUsdc: usdc(18),
    forfeitedAmountUsdc: usdc(12)
  }
};

export const mockHistory: ParticipationHistoryItem[] = [
  {
    id: "history-spring",
    challengeName: "Spring Resolution",
    status: "WON",
    stakeAmountUsdc: usdc(20),
    claimAmountUsdc: usdc(31.2),
    endedAt: "2026-05-16"
  },
  {
    id: "history-april",
    challengeName: "April Base Miles",
    status: "LOST",
    stakeAmountUsdc: usdc(15),
    claimAmountUsdc: usdc(0),
    endedAt: "2026-04-27"
  }
];

export function getMockChallenge(challengeId: string): Challenge | null {
  return mockChallenges.find((challenge) => challenge.id === challengeId) ?? null;
}

export function getMockParticipation(challengeId: string): Participation {
  const challenge = getMockChallenge(challengeId);
  const existing = mockParticipations[challengeId];

  if (existing) {
    return existing;
  }

  return {
    challengeId,
    status: "NOT_JOINED",
    achievedDays: 0,
    requiredDays: challenge?.requiredDays ?? 0,
    submittedToday: false,
    stakeAmountUsdc: challenge?.stakeAmountUsdc ?? 0n,
    claimAmountUsdc: 0n,
    forfeitedAmountUsdc: challenge?.stakeAmountUsdc ?? 0n
  };
}

export function getMockResolution(challengeId: string): Resolution {
  const participation = getMockParticipation(challengeId);

  if (participation.status === "PENDING_REVIEW") {
    return {
      challengeId,
      status: "PENDING_REVIEW",
      outcome: null,
      claimAmountUsdc: 0n,
      forfeitedAmountUsdc: participation.forfeitedAmountUsdc
    };
  }

  return {
    challengeId,
    status: "RESOLVED",
    outcome: participation.status === "WON" ? "WON" : participation.status === "LOST" ? "LOST" : null,
    claimAmountUsdc: participation.claimAmountUsdc,
    forfeitedAmountUsdc: participation.forfeitedAmountUsdc
  };
}
