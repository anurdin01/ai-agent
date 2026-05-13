"use client";

import {
  Brain,
  Check,
  CheckCircle,
  CircleAlert,
  Waves,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { TypographyLarge, TypographyMuted, TypographySmall } from "@/components/ui/typography";
import type { DemoLogEntry, LogKind } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

const timelineMap: Record<
  LogKind,
  { Icon: React.ComponentType<{ className?: string; strokeWidth?: number }>; className: string }
> = {
  analyzing: {
    Icon: Waves,
    className: "bg-[var(--info-soft)] text-[var(--info)]",
  },
  thinking: {
    Icon: Brain,
    className: "bg-accent text-accent-foreground",
  },
  done: {
    Icon: Check,
    className: "bg-[var(--ok-soft)] text-[var(--ok)]",
  },
  approved: {
    Icon: CheckCircle,
    className: "bg-primary text-primary-foreground",
  },
  warn: {
    Icon: CircleAlert,
    className: "bg-[var(--warn-soft)] text-[var(--warn)]",
  },
};

const labelMap: Record<LogKind, string> = {
  analyzing: "ANALYZING",
  thinking: "THINKING",
  done: "DONE",
  approved: "APPROVED",
  warn: "WARNING",
};

function badgeVariantForKind(
  kind: LogKind,
): "default" | "secondary" | "outline" | "destructive" {
  if (kind === "done") return "default";
  if (kind === "warn") return "destructive";
  if (kind === "analyzing") return "secondary";
  return "outline";
}

function TimelineIcon({ kind }: { kind: LogKind }) {
  const e = timelineMap[kind] ?? timelineMap.done;
  const Icon = e.Icon;
  return (
    <div
      className={cn(
        "z-1 flex size-7 shrink-0 items-center justify-center rounded-full border border-border",
        e.className,
      )}
    >
      <Icon className="size-3.5" strokeWidth={2} />
    </div>
  );
}

function LogEntry({
  entry,
  isLive,
  isLast,
}: {
  entry: DemoLogEntry;
  isLive: boolean;
  isLast: boolean;
}) {
  return (
    <div
      className={cn("rise relative flex gap-3 pb-4", isLast && "pb-0")}
    >
      {!isLast && (
        <div className="bg-border absolute top-7 bottom-0 left-[13px] w-px" />
      )}
      <TimelineIcon kind={entry.kind} />
      <div className="min-w-0 flex-1 pt-0.5">
        <div
          className={cn(
            "mb-1 flex flex-wrap items-center gap-2",
            !entry.label && !entry.text && "mb-0",
          )}
        >
          <Badge
            variant={badgeVariantForKind(entry.kind)}
            className="font-mono text-[10.5px]"
          >
            [{labelMap[entry.kind]}]
          </Badge>
          {entry.label && (
            <TypographyLarge className="text-sm font-semibold">{entry.label}</TypographyLarge>
          )}
          {isLive &&
            entry.kind !== "done" &&
            entry.kind !== "approved" && (
              <TypographySmall className="ml-auto inline-flex items-center gap-1.5 font-mono">
                <span className="pulse-dot" />
                running
              </TypographySmall>
            )}
        </div>
        {entry.text && (
          <TypographyMuted>
            {entry.text}
            {isLive && <span className="caret-blink" />}
          </TypographyMuted>
        )}
        {entry.body && (
          <TypographyMuted className="mt-0.5">{entry.body}</TypographyMuted>
        )}
        {entry.fields && (
          <div className="border-border bg-border mt-2 grid grid-cols-[repeat(auto-fit,minmax(140px,1fr))] gap-px overflow-hidden rounded-lg border">
            {entry.fields.map(([k, v]) => (
              <div key={k} className="bg-card px-2.5 py-2">
                <div className="text-muted-foreground text-[10.5px] font-medium tracking-wide uppercase">
                  {k}
                </div>
                <div className="mt-0.5 font-mono text-sm">{v}</div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function AgentLogView({
  entries,
  liveIndex,
}: {
  entries: DemoLogEntry[];
  liveIndex: number;
}) {
  return (
    <div className="py-1">
      {entries.map((e, i) => (
        <LogEntry
          key={i}
          entry={e}
          isLive={i === liveIndex}
          isLast={i === entries.length - 1 && liveIndex < 0}
        />
      ))}
    </div>
  );
}
