import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { ChallengeActionPanel } from "@/components/challenge/ChallengeActionPanel";
import type { Participation } from "@/lib/domain";
import { getMockChallenge, getMockParticipation } from "@/lib/mock-data";
import { usdc } from "@/lib/money/format";

const challenge = getMockChallenge("tokyo-10k-may")!;

const handlers = {
  onJoin: vi.fn(),
  onSubmitSteps: vi.fn(),
  onClaim: vi.fn()
};

function renderPanel(participation: Participation) {
  render(<ChallengeActionPanel challenge={challenge} participation={participation} {...handlers} />);
}

describe("ChallengeActionPanel", () => {
  it("shows join CTA with explicit stake, return, and failure loss for non-participants", () => {
    renderPanel({
      ...getMockParticipation("weekend-8k"),
      challengeId: challenge.id,
      stakeAmountUsdc: challenge.stakeAmountUsdc,
      forfeitedAmountUsdc: challenge.stakeAmountUsdc
    });

    const button = screen.getByRole("button", { name: /Stake 25\.00 USDC & Join/i });
    expect(button).toHaveClass("rounded-pill");
    expect(screen.getByText("If achieved")).toBeInTheDocument();
    expect(screen.getByText("-25.00 USDC")).toHaveClass("font-mono", "text-semantic-down");
  });

  it("shows progress and submit CTA for joined participants", () => {
    renderPanel(getMockParticipation("tokyo-10k-may"));

    const button = screen.getByRole("button", { name: /Submit today's steps/i });
    expect(button).toHaveClass("rounded-pill");
    expect(screen.getAllByText("3 / 5")[0]).toHaveClass("font-mono");
    expect(screen.getByText("37.50 USDC")).toHaveClass("font-mono", "text-semantic-up");
  });

  it("shows claim CTA and claim amount for winners", () => {
    renderPanel({
      ...getMockParticipation("spring-resolution"),
      challengeId: challenge.id
    });

    const button = screen.getByRole("button", { name: /Claim my prize/i });
    expect(button).toHaveClass("rounded-pill");
    expect(screen.getByText("31.20 USDC")).toHaveClass("font-mono", "text-semantic-up");
  });

  it("shows forfeited amount for losers", () => {
    renderPanel({
      challengeId: challenge.id,
      status: "LOST",
      achievedDays: 2,
      requiredDays: 5,
      submittedToday: true,
      stakeAmountUsdc: usdc(25),
      claimAmountUsdc: 0n,
      forfeitedAmountUsdc: usdc(25)
    });

    expect(screen.getByText("-25.00 USDC")).toHaveClass("font-mono", "text-semantic-down");
    expect(screen.getByRole("link", { name: /View another challenge/i })).toHaveClass("rounded-pill");
  });

  it("disables the CTA while pending review", () => {
    renderPanel({
      ...getMockParticipation("review-window"),
      challengeId: challenge.id
    });

    const button = screen.getByRole("button", { name: /Pending review/i });
    expect(button).toBeDisabled();
    expect(button).toHaveClass("rounded-pill");
  });
});
