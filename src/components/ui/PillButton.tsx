import Link from "next/link";
import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "@/lib/utils";

type ButtonVariant = "primary" | "secondary" | "tertiary" | "dark" | "disabled";
type ButtonSize = "default" | "cta";

function buttonClasses(variant: ButtonVariant, size: ButtonSize, className?: string): string {
  return cn(
    "inline-flex items-center justify-center gap-xs rounded-pill text-[16px] font-semibold leading-[1.15] tracking-normal transition-colors focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2",
    size === "cta" ? "min-h-[56px] px-xl py-base" : "min-h-[44px] px-md py-sm",
    variant === "primary" && "bg-primary text-white active:bg-primary-active",
    variant === "secondary" && "bg-surface-strong text-ink active:bg-hairline",
    variant === "tertiary" && "min-h-[44px] px-xs text-primary",
    variant === "dark" && "bg-surface-dark-elevated text-white",
    variant === "disabled" && "cursor-not-allowed bg-primary-disabled text-white",
    className
  );
}

type PillButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

export function PillButton({ variant = "primary", size = "default", className, disabled, ...props }: PillButtonProps) {
  const effectiveVariant = disabled ? "disabled" : variant;

  return <button className={buttonClasses(effectiveVariant, size, className)} disabled={disabled} {...props} />;
}

export function PillLink({
  href,
  children,
  variant = "primary",
  size = "default",
  className
}: {
  href: string;
  children: ReactNode;
  variant?: Exclude<ButtonVariant, "disabled">;
  size?: ButtonSize;
  className?: string;
}) {
  return (
    <Link href={href} className={buttonClasses(variant, size, className)}>
      {children}
    </Link>
  );
}
