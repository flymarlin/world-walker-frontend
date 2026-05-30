import type { ChallengeStatus, ParticipationStatus } from "@/lib/domain";

export function challengeStatusLabel(status: ChallengeStatus): string {
  switch (status) {
    case "OPEN":
      return "Open";
    case "ACTIVE":
      return "Active";
    case "ENDED":
      return "Ended";
    case "PENDING_REVIEW":
      return "Pending review";
  }
}

export function participationStatusLabel(status: ParticipationStatus): string {
  switch (status) {
    case "NOT_JOINED":
      return "Not joined";
    case "JOINED":
      return "Joined";
    case "WON":
      return "Won";
    case "LOST":
      return "Lost";
    case "PENDING_REVIEW":
      return "Pending review";
  }
}
