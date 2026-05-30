"use client";

import { create } from "zustand";
import type { Participation } from "@/lib/domain";

type AppState = {
  worldIdVerified: boolean;
  nullifierHash: string | null;
  walletAddress: string | null;
  participationOverrides: Record<string, Participation>;
  setWorldIdVerified: (nullifierHash: string) => void;
  setWalletAddress: (walletAddress: string) => void;
  setParticipation: (participation: Participation) => void;
  signOut: () => void;
};

export const useAppStore = create<AppState>((set) => ({
  worldIdVerified: true,
  nullifierHash: "mock-nullifier",
  walletAddress: "0x71C7656EC7ab88b098defB751B7401B5f6d8976F",
  participationOverrides: {},
  setWorldIdVerified: (nullifierHash) => set({ worldIdVerified: true, nullifierHash }),
  setWalletAddress: (walletAddress) => set({ walletAddress }),
  setParticipation: (participation) =>
    set((state) => ({
      participationOverrides: {
        ...state.participationOverrides,
        [participation.challengeId]: participation
      }
    })),
  signOut: () =>
    set({
      worldIdVerified: false,
      nullifierHash: null,
      walletAddress: null,
      participationOverrides: {}
    })
}));
