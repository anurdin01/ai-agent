import type { LucideIcon } from "lucide-react";
import { Film, Layers, Settings2, SlidersHorizontal, Waves, ShieldAlert } from "lucide-react";

/**
 * Stable ids shared with legacy hash-router (`legacy/nav-routes.js`).
 * Legacy has four link routes; `tweaks` is app-only (opens theme / accent dialog).
 */
export const NAV_ROUTE_IDS = [
  "dashboard",
  "agent",
  "projects",
  "settings",
  "admin",
  "tweaks",
] as const;

export type NavRouteId = (typeof NAV_ROUTE_IDS)[number];

export type NavRouteLink = {
  id: Exclude<NavRouteId, "tweaks">;
  href: string;
  label: string;
};

export type NavRouteAction = {
  id: "tweaks";
  label: string;
};

export type NavRouteEntry = NavRouteLink | NavRouteAction;

export const NAV_ROUTES: readonly NavRouteEntry[] = [
  { id: "dashboard", href: "/", label: "Dashboard" },
  { id: "agent", href: "/agent", label: "Music to Video" },
  { id: "projects", href: "/projects", label: "Projects" },
  { id: "settings", href: "/settings", label: "Settings" },
  { id: "admin", href: "/admin/users", label: "Admin" },
  { id: "tweaks", label: "Tweaks" },
];

export const NAV_ROUTE_ICONS = {
  dashboard: Layers,
  agent: Waves,
  projects: Film,
  settings: Settings2,
  admin: ShieldAlert,
  tweaks: SlidersHorizontal,
} as const satisfies Record<NavRouteId, LucideIcon>;
