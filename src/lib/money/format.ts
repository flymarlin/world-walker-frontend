const USDC_DECIMALS = 1_000_000n;

export function usdc(units: number): bigint {
  return BigInt(Math.round(units * Number(USDC_DECIMALS)));
}

export function formatUsdc(amount: bigint, options?: { sign?: "plus" | "minus" | "auto" }): string {
  const sign = amount < 0n ? "-" : options?.sign === "plus" ? "+" : options?.sign === "minus" ? "-" : "";
  const absolute = amount < 0n ? -amount : amount;
  const whole = absolute / USDC_DECIMALS;
  const fractional = absolute % USDC_DECIMALS;
  const cents = Number((fractional * 100n) / USDC_DECIMALS);

  return `${sign}${whole.toLocaleString("en-US")}.${cents.toString().padStart(2, "0")} USDC`;
}

export function formatSteps(steps: number): string {
  return steps.toLocaleString("en-US");
}
