import { NumberDisplay } from "@/components/ui/NumberDisplay";
import { cn } from "@/lib/utils";

export function Metric({
  label,
  value,
  className,
  valueClassName
}: {
  label: string;
  value: React.ReactNode;
  className?: string;
  valueClassName?: string;
}) {
  return (
    <div className={cn("min-w-0", className)}>
      <p className="caption text-muted">{label}</p>
      <NumberDisplay className={cn("mt-xxs block text-ink", valueClassName)}>{value}</NumberDisplay>
    </div>
  );
}
