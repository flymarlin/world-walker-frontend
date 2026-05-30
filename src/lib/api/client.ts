import type { Resolution } from "@/lib/domain";
import { getMockResolution } from "@/lib/mock-data";

type SubmitStepsInput = {
  challengeId: string;
  date: string;
  stepCount: number;
  sourceMetadata: Record<string, unknown>;
};

type SubmitStepsResponse = {
  accepted: boolean;
  reviewStatus: "CLEAR" | "FLAGGED" | "PENDING";
  message: string;
};

const backendUrl = process.env.NEXT_PUBLIC_BACKEND_URL ?? "http://localhost:3001";
const devToken = process.env.NEXT_PUBLIC_DEV_AUTH_TOKEN ?? "dev-token";

function normalizeApiResolution(raw: unknown, challengeId: string): Resolution {
  const value = raw as Partial<{
    status: "PENDING_REVIEW" | "RESOLVED";
    outcome: "WON" | "LOST" | null;
    claimAmountUsdc: string | number;
    forfeitedAmountUsdc: string | number;
  }>;

  return {
    challengeId,
    status: value.status ?? "PENDING_REVIEW",
    outcome: value.outcome ?? null,
    claimAmountUsdc: BigInt(value.claimAmountUsdc ?? 0),
    forfeitedAmountUsdc: BigInt(value.forfeitedAmountUsdc ?? 0)
  };
}

async function apiFetch(path: string, init?: RequestInit): Promise<Response> {
  return fetch(`${backendUrl}${path}`, {
    ...init,
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${devToken}`,
      ...init?.headers
    }
  });
}

export async function submitSteps(input: SubmitStepsInput): Promise<SubmitStepsResponse> {
  try {
    const response = await apiFetch("/api/steps", {
      method: "POST",
      body: JSON.stringify(input)
    });

    if (!response.ok) {
      throw new Error(`POST /api/steps failed with ${response.status}`);
    }

    return (await response.json()) as SubmitStepsResponse;
  } catch (error) {
    console.info("Using mock /api/steps response for local development.", error);
    return {
      accepted: true,
      reviewStatus: input.sourceMetadata.wasUserEntered ? "FLAGGED" : "CLEAR",
      message: "Mock submission accepted."
    };
  }
}

export async function getChallengeResolution(challengeId: string): Promise<Resolution> {
  try {
    const response = await apiFetch(`/api/challenges/${challengeId}/resolution`);

    if (!response.ok) {
      throw new Error(`GET resolution failed with ${response.status}`);
    }

    return normalizeApiResolution(await response.json(), challengeId);
  } catch (error) {
    console.info("Using mock challenge resolution for local development.", error);
    return getMockResolution(challengeId);
  }
}

export async function getHealth(): Promise<{ ok: boolean }> {
  try {
    const response = await apiFetch("/health");
    return { ok: response.ok };
  } catch {
    return { ok: false };
  }
}
