import type { Challenge, Participation } from "@/lib/domain";
import { getMockChallenge, getMockParticipation } from "@/lib/mock-data";

export interface FitnessStakingContractReader {
  getChallenge(challengeId: string): Promise<Challenge | null>;
  getParticipation(challengeId: string, userAddress: string): Promise<Participation>;
}

export class MockFitnessStakingContractReader implements FitnessStakingContractReader {
  async getChallenge(challengeId: string): Promise<Challenge | null> {
    return getMockChallenge(challengeId);
  }

  async getParticipation(challengeId: string, _userAddress: string): Promise<Participation> {
    return getMockParticipation(challengeId);
  }
}

export const contractReader: FitnessStakingContractReader = new MockFitnessStakingContractReader();
