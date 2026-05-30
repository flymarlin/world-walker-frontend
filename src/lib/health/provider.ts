export type SourceMetadata = {
  wasUserEntered: boolean;
  sourceBundleId: string;
  platform: "ios" | "android" | "mock";
  validationFlags?: string[];
};

export type StepReadResult = {
  stepCount: number;
  sourceMetadata: SourceMetadata;
};

export interface HealthDataProvider {
  readStepsForDate(date: string): Promise<StepReadResult | null>;
}

function deterministicStepCount(seed: string): number {
  let hash = 0;

  for (let index = 0; index < seed.length; index += 1) {
    hash = (hash * 31 + seed.charCodeAt(index)) % 100_000;
  }

  return 8_500 + (hash % 4_200);
}

export class MockHealthDataProvider implements HealthDataProvider {
  constructor(private readonly challengeId: string) {}

  async readStepsForDate(date: string): Promise<StepReadResult> {
    return {
      stepCount: deterministicStepCount(`${this.challengeId}:${date}`),
      sourceMetadata: {
        wasUserEntered: false,
        sourceBundleId: "com.apple.health",
        platform: "mock"
      }
    };
  }
}

export class FlaggedMockHealthDataProvider implements HealthDataProvider {
  constructor(private readonly challengeId: string) {}

  async readStepsForDate(date: string): Promise<StepReadResult> {
    return {
      stepCount: deterministicStepCount(`manual:${this.challengeId}:${date}`),
      sourceMetadata: {
        wasUserEntered: true,
        sourceBundleId: "manual-entry",
        platform: "mock",
        validationFlags: ["MANUAL_ENTRY"]
      }
    };
  }
}

export function createHealthDataProvider(challengeId: string): HealthDataProvider {
  if (process.env.NEXT_PUBLIC_FLAGGED_HEALTH_MOCK === "true") {
    return new FlaggedMockHealthDataProvider(challengeId);
  }

  return new MockHealthDataProvider(challengeId);
}
