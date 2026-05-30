"use client";

import Link from "next/link";
import { Home, UserRound } from "lucide-react";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const tabs = [
  { href: "/", label: "Home", icon: Home },
  { href: "/profile", label: "Me", icon: UserRound }
];

export function TabBar() {
  const pathname = usePathname();

  return (
    <nav className="fixed inset-x-0 bottom-0 z-30 mx-auto w-full max-w-[430px] border-t border-hairline bg-canvas/95 px-base pb-[max(12px,env(safe-area-inset-bottom))] pt-sm backdrop-blur">
      <div className="grid grid-cols-2 gap-xs">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const active = tab.href === "/" ? pathname === "/" || pathname.startsWith("/challenges") : pathname.startsWith(tab.href);

          return (
            <Link
              key={tab.href}
              href={tab.href}
              className={cn(
                "flex min-h-[44px] flex-col items-center justify-center gap-xxs rounded-md text-[12px] font-medium leading-none transition-colors",
                active ? "text-ink" : "text-muted"
              )}
              aria-current={active ? "page" : undefined}
            >
              <Icon aria-hidden="true" className="h-5 w-5" strokeWidth={2} />
              <span>{tab.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
