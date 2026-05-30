"use client";

import { useIsUserVerified } from "@worldcoin/minikit-react";
import { isMiniKitInstalled } from "@/lib/minikit/client";

export function MiniKitVerificationProbe({ walletAddress }: { walletAddress: string | null }) {
  if (!walletAddress || !isMiniKitInstalled()) {
    return null;
  }

  return <MiniKitVerificationProbeInner walletAddress={walletAddress} />;
}

function MiniKitVerificationProbeInner({ walletAddress }: { walletAddress: string }) {
  const { isUserVerified, isLoading } = useIsUserVerified(walletAddress);

  return (
    <p className="caption text-muted">
      MiniKit verification: {isLoading ? "checking" : isUserVerified ? "verified" : "not verified"}
    </p>
  );
}
