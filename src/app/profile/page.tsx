"use client";

import { LogOut, RefreshCw, ShieldCheck, Wallet } from "lucide-react";
import { MiniKitVerificationProbe } from "@/components/challenge/MiniKitVerificationProbe";
import { BadgePill } from "@/components/ui/BadgePill";
import { Card } from "@/components/ui/Card";
import { Metric } from "@/components/ui/Metric";
import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { PillButton } from "@/components/ui/PillButton";
import { walletAuth } from "@/lib/minikit/client";
import { formatUsdc } from "@/lib/money/format";
import { mockHistory } from "@/lib/mock-data";
import { useAppStore } from "@/lib/store";
import { participationStatusLabel } from "@/lib/status";
import { abbreviateAddress } from "@/lib/utils";

export default function ProfilePage() {
  const worldIdVerified = useAppStore((state) => state.worldIdVerified);
  const nullifierHash = useAppStore((state) => state.nullifierHash);
  const walletAddress = useAppStore((state) => state.walletAddress);
  const setWalletAddress = useAppStore((state) => state.setWalletAddress);
  const signOut = useAppStore((state) => state.signOut);

  const reconnect = async () => {
    const result = await walletAuth();
    setWalletAddress(result.address);
  };

  return (
    <div className="space-y-lg px-base py-lg">
      <header>
        <p className="caption text-muted">Profile</p>
        <h1 className="display-hero mt-xs text-ink">Me</h1>
        <p className="body-md mt-sm text-body">Identity, wallet, and staking history stay visible because challenge funds are at risk.</p>
      </header>

      <Card className="space-y-base">
        <div className="flex items-center gap-sm">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-strong text-primary">
            <ShieldCheck aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <BadgePill>{worldIdVerified ? "Verified" : "Not verified"}</BadgePill>
            <p className="caption mt-xxs text-muted">World ID</p>
          </div>
        </div>
        <Metric label="Nullifier" value={nullifierHash ?? "None"} />
        <MiniKitVerificationProbe walletAddress={walletAddress} />
      </Card>

      <Card className="space-y-base">
        <div className="flex items-center gap-sm">
          <span className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-strong text-primary">
            <Wallet aria-hidden="true" className="h-5 w-5" />
          </span>
          <div>
            <BadgePill>{walletAddress ? "Connected" : "Disconnected"}</BadgePill>
            <p className="caption mt-xxs text-muted">World App wallet</p>
          </div>
        </div>
        <Metric label="Address" value={abbreviateAddress(walletAddress ?? undefined)} />
        <div className="grid grid-cols-2 gap-sm">
          <PillButton variant="secondary" className="w-full" onClick={reconnect}>
            <RefreshCw aria-hidden="true" className="h-4 w-4" />
            Reconnect
          </PillButton>
          <PillButton variant="secondary" className="w-full" onClick={signOut}>
            <LogOut aria-hidden="true" className="h-4 w-4" />
            Sign out
          </PillButton>
        </div>
      </Card>

      <section className="space-y-base">
        <div>
          <p className="caption text-muted">History</p>
          <h2 className="display-section mt-xs">Past challenges</h2>
        </div>

        <div className="rounded-xl border border-hairline bg-canvas">
          {mockHistory.map((item, index) => {
            const won = item.status === "WON";

            return (
              <div key={item.id} className="flex min-h-[64px] items-center gap-base border-hairline px-base py-sm last:border-b-0 [&:not(:last-child)]:border-b">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-surface-strong">
                  <span className="h-3 w-3 rounded-full bg-primary" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="title-md truncate text-ink">{item.challengeName}</p>
                  <p className="caption text-muted">{participationStatusLabel(item.status)} · {item.endedAt}</p>
                </div>
                <div className="text-right">
                  <NumberDisplay className={won ? "text-semantic-up" : "text-semantic-down"}>
                    {won ? formatUsdc(item.claimAmountUsdc, { sign: "plus" }) : formatUsdc(item.stakeAmountUsdc, { sign: "minus" })}
                  </NumberDisplay>
                </div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
