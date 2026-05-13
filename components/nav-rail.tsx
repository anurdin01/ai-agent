"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Clapperboard } from "lucide-react";

import { Button } from "@/components/ui/button";
import { NAV_ROUTE_ICONS, NAV_ROUTES } from "@/lib/nav-routes";
import { cn } from "@/lib/utils";
import { useApp } from "@/providers/app-providers";

export function NavRail() {
  const pathname = usePathname();
  const { credits, setTweakOpen } = useApp();

  return (
    <nav
      className="bg-sidebar text-sidebar-foreground z-20 flex h-full min-h-0 w-20 shrink-0 flex-col items-center border-r border-border py-3.5"
      aria-label="Main"
    >
      <div className="bg-foreground text-background mb-4 flex size-10 items-center justify-center rounded-lg">
        <Clapperboard className="size-5" strokeWidth={2} />
      </div>
      <div className="mb-3.5 h-px w-7 bg-border" />
      <div className="flex w-full flex-col items-center gap-1">
        {NAV_ROUTES.map((route) => {
          const Icon = NAV_ROUTE_ICONS[route.id];
          const isTweaks = route.id === "tweaks";
          const active =
            !isTweaks &&
            (route.href === "/"
              ? pathname === "/"
              : pathname === route.href ||
                pathname.startsWith(`${route.href}/`));
          const tileClass = cn(
            "relative flex h-14 w-16 flex-col items-center justify-center gap-1 rounded-lg border px-1 font-normal",
            active
              ? "border-primary/30 bg-card text-primary"
              : "text-muted-foreground hover:bg-background/80 hover:text-foreground border-transparent",
          );

          if (isTweaks) {
            return (
              <Button
                key={route.id}
                type="button"
                variant="ghost"
                className={tileClass}
                onClick={() => setTweakOpen(true)}
                title="Theme & accent"
              >
                <Icon className="size-[18px]" strokeWidth={1.6} />
                <span className="max-w-[4.5rem] text-center text-[9.5px] leading-none font-medium">
                  {route.label}
                </span>
              </Button>
            );
          }

          return (
            <Button
              key={route.href}
              type="button"
              variant="ghost"
              nativeButton={false}
              render={<Link href={route.href} title={route.label} />}
              className={tileClass}
            >
              {active && (
                <span className="bg-primary absolute top-3 bottom-3 -left-2.5 w-[3px] rounded-full" />
              )}
              <Icon className="size-[18px]" strokeWidth={active ? 2 : 1.6} />
              <span className="max-w-[4.5rem] text-center text-[9.5px] leading-none font-medium">
                {route.label}
              </span>
            </Button>
          );
        })}
      </div>
      <div className="mt-auto flex w-full flex-col items-center gap-2.5">
        <div
          title="Tokens"
          className="bg-card flex h-9 w-[52px] flex-col items-center justify-center gap-0.5 rounded-md border border-border font-mono leading-none"
        >
          <span className="text-primary text-xs font-semibold">{credits}</span>
          <span className="text-muted-foreground text-[9px] uppercase tracking-wide">
            token
          </span>
        </div>
        <div
          title="Arya Pratama"
          className="flex size-9 items-center justify-center rounded-full border-2 border-card bg-gradient-to-br from-[#e7c89c] to-[#b07a4a] text-sm font-semibold text-white"
        >
          AP
        </div>
      </div>
    </nav>
  );
}
