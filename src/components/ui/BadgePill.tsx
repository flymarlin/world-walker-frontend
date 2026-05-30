import { cn } from "@/lib/utils";

export function BadgePill({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex min-h-[26px] items-center rounded-pill bg-surface-strong px-sm text-[12px] font-semibold uppercase leading-[1.5] tracking-normal text-ink", className)}>
      {children}
    </span>
  );
}
