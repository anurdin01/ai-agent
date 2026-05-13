"use client";

import type { ReactNode } from "react";

import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { TypographyLarge, TypographySmall } from "@/components/ui/typography";
import { cn } from "@/lib/utils";

export type ProjectVideoStatus = "Done" | "Processing" | "Draft";

export const PROJECT_VIDEO_STATUS_MAP: Record<
  ProjectVideoStatus,
  {
    variant: "outline";
    label: string;
    cta: string;
    className?: string;
  }
> = {
  Done: {
    variant: "outline",
    label: "Done",
    cta: "Open",
    className:
      "border-transparent bg-[var(--ok-soft)] text-[var(--ok)] text-[10px]",
  },
  Processing: {
    variant: "outline",
    label: "Processing",
    cta: "Continue",
    className:
      "border-transparent bg-[var(--warn-soft)] text-[var(--warn)] text-[10px]",
  },
  Draft: {
    variant: "outline",
    label: "Draft",
    cta: "Continue",
  },
};

export type ProjectVideoCardProps = {
  title: string;
  palette: readonly [string, string, string];
  duration: string;
  /** Used for the gradient thumbnail caption (top-left). */
  sceneCount: number;
  status: ProjectVideoStatus;
  /** Mono detail line under optional `metaExtra`. */
  metaLine: string;
  actions: ReactNode;
  /** Optional row between title and meta line (e.g. genre · style). */
  metaExtra?: ReactNode;
  selected?: boolean;
  onCardClick?: () => void;
  className?: string;
  /** When status is Processing, show the small pulse indicator in the badge. */
  processingPulse?: boolean;
};

export function ProjectVideoCard({
  title,
  palette,
  duration,
  sceneCount,
  status,
  metaLine,
  metaExtra,
  actions,
  selected,
  onCardClick,
  className,
  processingPulse,
}: ProjectVideoCardProps) {
  const s = PROJECT_VIDEO_STATUS_MAP[status];
  const [c1, c2, c3] = palette;
  const thumbCaption = `${sceneCount} SCENES · ${duration}`;

  return (
    <Card
      className={cn(
        "hover:border-primary/25 group overflow-hidden py-0 transition-shadow hover:shadow-md",
        onCardClick != null && "cursor-pointer",
        selected && "ring-2 ring-ring",
        className,
      )}
      onClick={onCardClick}
    >
      <div className="p-2 pb-0">
        <div
          className="scene-thumb relative"
          style={{
            background: `linear-gradient(155deg, ${c1} 0%, ${c2} 60%, ${c3} 100%)`,
          }}
        >
          <div className="scene-thumb-stripes" />
          <div
            className="pointer-events-none absolute inset-0"
            style={{ boxShadow: "inset 0 0 80px rgba(0,0,0,0.15)" }}
          />
          <div className="absolute top-2 left-2 font-mono text-[10px] font-medium tracking-wide text-white/85">
            {thumbCaption}
          </div>
          <div className="absolute right-2 bottom-2 rounded bg-black/40 px-1.5 py-0.5 font-mono text-[10px] text-white backdrop-blur-sm">
            {duration}
          </div>
        </div>
      </div>
      <CardContent className="flex flex-col gap-1.5 p-3">
        <div className="flex items-center justify-between gap-2">
          <TypographyLarge className="line-clamp-1 text-sm">{title}</TypographyLarge>
          <Badge
            variant={s.variant}
            className={cn("shrink-0 text-[10px]", s.className)}
          >
            {processingPulse && status === "Processing" && (
              <span className="pulse-dot size-1" />
            )}
            {s.label}
          </Badge>
        </div>
        {metaExtra}
        <TypographySmall className="font-mono text-[11.5px]">
          {metaLine}
        </TypographySmall>
        <div
          className="mt-1 flex gap-1.5"
          onClick={onCardClick ? (e) => e.stopPropagation() : undefined}
        >
          {actions}
        </div>
      </CardContent>
    </Card>
  );
}
