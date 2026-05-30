export type ChallengeStatus = "OPEN" | "ACTIVE" | "ENDED" | "PENDING_REVIEW";

export type ParticipationStatus =
  | "NOT_JOINED"
  | "JOINED"
  | "WON"
  | "LOST"
  | "PENDING_REVIEW";

export type Challenge = {
  id: string;
  name: string;
  status: ChallengeStatus;
  summary: string;
  stakeAmountUsdc: bigint;
  durationDays: number;
  dailyGoalSteps: number;
  requiredDays: number;
  participants: number;
  estimatedPrizePoolUsdc: bigint;
  startsAt: string;
  endsAt: string;
};

export type Participation = {
  challengeId: string;
  status: ParticipationStatus;
  achievedDays: number;
  requiredDays: number;
  submittedToday: boolean;
  stakeAmountUsdc: bigint;
  claimAmountUsdc: bigint;
  forfeitedAmountUsdc: bigint;
};

export type Resolution = {
  challengeId: string;
  status: "PENDING_REVIEW" | "RESOLVED";
  outcome: "WON" | "LOST" | null;
  claimAmountUsdc: bigint;
  forfeitedAmountUsdc: bigint;
};

export type ParticipationHistoryItem = {
  id: string;
  challengeName: string;
  status: ParticipationStatus;
  stakeAmountUsdc: bigint;
  claimAmountUsdc: bigint;
  endedAt: string;
};
