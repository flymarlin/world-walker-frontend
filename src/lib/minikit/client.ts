"use client";

import { MiniKit } from "@worldcoin/minikit-js";

export type WalletAuthResult = {
  address: string;
  source: "minikit" | "mock";
};

export type StubTransactionResult = {
  success: true;
  transactionId: string;
};

const mockAddress = "0x71C7656EC7ab88b098defB751B7401B5f6d8976F";

function getAppId(): string | undefined {
  return process.env.NEXT_PUBLIC_WORLD_APP_ID;
}

function randomAlphaNonce(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID().replaceAll("-", "").slice(0, 16);
  }

  return Math.random().toString(36).slice(2, 18).padEnd(16, "0");
}

export function installMiniKit(): void {
  if (typeof window === "undefined") {
    return;
  }

  try {
    MiniKit.install(getAppId());
  } catch (error) {
    console.info("MiniKit install skipped in local development.", error);
  }
}

export function isMiniKitInstalled(): boolean {
  if (typeof window === "undefined") {
    return false;
  }

  try {
    return MiniKit.isInstalled();
  } catch {
    return false;
  }
}

export async function walletAuth(): Promise<WalletAuthResult> {
  installMiniKit();

  if (!isMiniKitInstalled()) {
    return { address: mockAddress, source: "mock" };
  }

  const result = await MiniKit.walletAuth({
    nonce: randomAlphaNonce(),
    statement: "Connect your World App wallet to World Walker."
  });

  return {
    address: result.data?.address ?? mockAddress,
    source: "minikit"
  };
}

export async function sendStakeTransaction(challengeId: string, stakeAmountUsdc: bigint): Promise<StubTransactionResult> {
  installMiniKit();

  // TODO: replace this stub with MiniKit.sendTransaction for USDC approve + join.
  console.log("MiniKit stake transaction stub", {
    challengeId,
    stakeAmountUsdc: stakeAmountUsdc.toString(),
    installed: isMiniKitInstalled()
  });

  return { success: true, transactionId: `mock-stake-${challengeId}` };
}

export async function sendClaimTransaction(challengeId: string): Promise<StubTransactionResult> {
  installMiniKit();

  // TODO: replace this stub with MiniKit.sendTransaction for FitnessStaking.claim.
  console.log("MiniKit claim transaction stub", {
    challengeId,
    installed: isMiniKitInstalled()
  });

  return { success: true, transactionId: `mock-claim-${challengeId}` };
}
