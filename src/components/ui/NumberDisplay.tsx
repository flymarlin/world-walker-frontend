import { cn } from "@/lib/utils";

export function NumberDisplay({
  children,
  className,
  as: Component = "span"
}: {
  children: React.ReactNode;
  className?: string;
  as?: "span" | "div" | "p";
}) {
  return <Component className={cn("font-mono text-[18px] font-medium leading-[1.4] tracking-normal", className)}>{children}</Component>;
}
