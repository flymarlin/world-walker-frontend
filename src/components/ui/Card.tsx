import { cn } from "@/lib/utils";

export function Card({
  children,
  className,
  dark = false
}: {
  children: React.ReactNode;
  className?: string;
  dark?: boolean;
}) {
  return (
    <section
      className={cn(
        "rounded-xl p-md",
        dark ? "bg-surface-dark-elevated text-white" : "border border-hairline bg-canvas text-ink",
        className
      )}
    >
      {children}
    </section>
  );
}
