"use client";

import {
  ArrowRight,
  Clock,
  Coins,
  Film,
  Layers,
  Play,
  Settings2,
  Sparkles,
  Download,
} from "lucide-react";

import { auth } from "@/lib/firebase";

import { ProjectVideoCard, PROJECT_VIDEO_STATUS_MAP } from "@/components/project-video-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LinkButton } from "@/components/ui/link-button";
import { Progress, ProgressTrack, ProgressIndicator } from "@/components/ui/progress";
import {
  TypographyDisplay,
  TypographyEyebrow,
  TypographyH2,
  TypographyH3,
  TypographyLarge,
  TypographyP,
  TypographySmall,
} from "@/components/ui/typography";
import { useApp } from "@/providers/app-providers";
import { cn } from "@/lib/utils";

const RECENT_VIDEOS = [
  {
    title: "Midnight Dreams",
    scenes: 12,
    duration: "3m 24s",
    status: "Done" as const,
    updated: "2 days ago",
    palette: ["#dcc9b0", "#a3825e", "#3d2a1a"] as const,
  },
  {
    title: "Summer Vibes",
    scenes: 8,
    duration: "2m 10s",
    status: "Processing" as const,
    updated: "Today",
    palette: ["#f1d5a4", "#d99257", "#7c4419"] as const,
  },
  {
    title: "City Lights",
    scenes: 10,
    duration: "3m 04s",
    status: "Draft" as const,
    updated: "Today",
    palette: ["#c2c8d4", "#7a8298", "#2a2f44"] as const,
  },
  {
    title: "Neon Rain",
    scenes: 16,
    duration: "4m 52s",
    status: "Done" as const,
    updated: "5 days ago",
    palette: ["#a98bff", "#5e3aa0", "#1f1042"] as const,
  },
] as const;

const ACTIVITY = [
  {
    kind: "gen" as const,
    title: "Scene 03 generated",
    subject: "City Lights",
    time: "5m ago",
    color: "accent" as const,
  },
  {
    kind: "approve" as const,
    title: "Storyboard approved",
    subject: "Summer Vibes",
    time: "1h ago",
    color: "ok" as const,
  },
  {
    kind: "create" as const,
    title: "New project created",
    subject: "City Lights",
    time: "2h ago",
    color: "info" as const,
  },
  {
    kind: "export" as const,
    title: "Video exported",
    subject: "Midnight Dreams",
    time: "2d ago",
    color: "default" as const,
  },
];

const TIPS = [
  "Upload a front-facing photo for better lipsync accuracy.",
  "Use cinematic scenes for bridge and instrumental sections.",
  "16:9 for YouTube, 9:16 for Instagram Reels.",
];

function greetingFor(date = new Date()) {
  const h = date.getHours();
  if (h >= 5 && h < 12) return "Good morning";
  if (h >= 12 && h < 18) return "Good afternoon";
  return "Good evening";
}

function BreakdownItem({
  label,
  value,
  dot,
}: {
  label: string;
  value: string;
  dot: string;
}) {
  return (
    <div className="flex items-center gap-1.5 text-xs">
      <span
        className="size-1.5 shrink-0 rounded-full"
        style={{ background: dot }}
      />
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-mono text-foreground">{value}</span>
    </div>
  );
}

function ActivityRow({
  activity,
  isLast,
}: {
  activity: (typeof ACTIVITY)[0];
  isLast: boolean;
}) {
  const dotColor = {
    accent: "var(--primary)",
    ok: "var(--ok)",
    info: "var(--info)",
    default: "var(--muted-foreground)",
  }[activity.color];
  return (
    <div
      className={cn(
        "flex gap-3 py-2.5",
        !isLast && "border-b border-border",
      )}
    >
      <div className="relative mt-1.5 w-2 shrink-0">
        <span
          className="block size-2 rounded-full"
          style={{ background: dotColor }}
        />
      </div>
      <TypographyP className="min-w-0 flex-1">
        {activity.title}{" "}
        <span className="text-muted-foreground">— {activity.subject}</span>
      </TypographyP>
      <TypographySmall className="shrink-0 font-mono text-[11.5px]">
        {activity.time}
      </TypographySmall>
    </div>
  );
}

export function DashboardView() {
  const { credits } = useApp();
  const greeting = greetingFor();
  const user = auth.currentUser;
  const displayName = user?.displayName || user?.email || "Guest";

  return (
    <main className="bg-background flex min-h-0 min-w-0 flex-1 flex-col">
      <header className="bg-background sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b border-border px-6 sm:px-8">
        <div className="flex flex-col gap-0.5 leading-tight">
          <TypographyEyebrow>Home</TypographyEyebrow>
          <TypographyH2 className="text-xl italic md:text-xl">Dashboard</TypographyH2>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-xs">
            <Coins className="text-primary size-3" /> {credits} token
          </Badge>
          <LinkButton href="/settings" variant="ghost" size="sm" title="Settings">
            <Settings2 className="size-3.5" />
          </LinkButton>
          <LinkButton href="/agent" size="sm">
            <Sparkles className="size-3.5" /> New Music Video
          </LinkButton>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-6 py-7 sm:px-8 sm:py-7">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-6">
          <div className="rise flex flex-col gap-1.5">
            <span className="text-muted-foreground text-[13px] tracking-wide">
              {greeting},
            </span>
            <TypographyDisplay className="text-[44px] leading-none">
              {displayName}.
            </TypographyDisplay>
            <TypographyP className="text-muted-foreground m-0">
              You have <strong className="text-foreground">3 projects</strong> in
              progress.
            </TypographyP>
          </div>

          <div className="rise grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <Card className="p-4">
              <TypographyEyebrow className="mb-1.5 flex items-center gap-1.5 text-[11.5px]">
                <Film className="size-3" /> Videos Created
              </TypographyEyebrow>
              <div className="font-mono text-[28px] font-semibold tracking-tight">
                24
              </div>
              <TypographySmall className="mt-1 text-[11.5px]">
                ↑ 4 this week
              </TypographySmall>
            </Card>
            <Card className="p-4">
              <TypographyEyebrow className="mb-1.5 flex items-center gap-1.5 text-[11.5px]">
                <Coins className="size-3" /> Tokens Used
              </TypographyEyebrow>
              <div className="font-mono text-[28px] font-semibold tracking-tight">
                3,760
              </div>
              <TypographySmall className="mt-1 text-[11.5px]">
                of 5,000 this month
              </TypographySmall>
            </Card>
            <Card className="p-4">
              <TypographyEyebrow className="mb-1.5 flex items-center gap-1.5 text-[11.5px]">
                <Clock className="size-3" /> Total Duration
              </TypographyEyebrow>
              <div className="font-mono text-[28px] font-semibold tracking-tight">
                18m 42s
              </div>
              <TypographySmall className="mt-1 text-[11.5px]">
                across all videos
              </TypographySmall>
            </Card>
            <Card className="p-4">
              <TypographyEyebrow className="mb-1.5 flex items-center gap-1.5 text-[11.5px]">
                <Layers className="size-3" /> Scenes Generated
              </TypographyEyebrow>
              <div className="font-mono text-[28px] font-semibold tracking-tight">
                186
              </div>
              <TypographySmall className="mt-1 text-[11.5px]">
                ↑ 22 this week
              </TypographySmall>
            </Card>
          </div>

          <Card className="rise p-4">
            <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Coins className="text-primary size-3.5" />
                <TypographyLarge className="text-sm">Token usage this month</TypographyLarge>
                <Badge variant="outline" className="text-[10px]">
                  Pro plan
                </Badge>
              </div>
              <span className="font-mono text-sm font-semibold">
                <span className="text-primary">3,760</span>
                <span className="text-muted-foreground"> / 5,000</span>
              </span>
            </div>
            <Progress value={Math.round((3760 / 5000) * 100)} className="mb-2">
              <ProgressTrack className="h-2.5">
                <ProgressIndicator />
              </ProgressTrack>
            </Progress>
            <div className="text-muted-foreground flex flex-wrap gap-4 text-xs">
              <BreakdownItem
                label="Lipsync scenes"
                value="98 token"
                dot="var(--primary)"
              />
              <BreakdownItem
                label="Scene frames"
                value="54 token"
                dot="var(--info)"
              />
              <BreakdownItem
                label="AI planning"
                value="34 token"
                dot="var(--ok)"
              />
            </div>
          </Card>

          <div className="rise flex flex-col gap-3">
            <div className="flex items-baseline justify-between gap-2">
              <TypographyH3 className="m-0 md:text-[15px]">Recent videos</TypographyH3>
              <LinkButton
                href="/projects"
                variant="link"
                size="sm"
                className="h-auto px-0 text-xs"
              >
                View all projects <ArrowRight className="size-3" />
              </LinkButton>
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {RECENT_VIDEOS.map((v) => {
                const s = PROJECT_VIDEO_STATUS_MAP[v.status];
                return (
                  <ProjectVideoCard
                    key={v.title}
                    title={v.title}
                    palette={v.palette}
                    duration={v.duration}
                    sceneCount={v.scenes}
                    status={v.status}
                    metaLine={`${v.scenes} scenes · ${v.duration} · ${v.updated}`}
                    actions={
                      <>
                        <LinkButton
                          href="/agent"
                          variant={v.status === "Done" ? "outline" : "default"}
                          size="sm"
                          className="flex-1"
                        >
                          {v.status === "Done" ? (
                            <>
                              <Play className="size-3" /> {s.cta}
                            </>
                          ) : (
                            <>
                              <ArrowRight className="size-3" /> {s.cta}
                            </>
                          )}
                        </LinkButton>
                        {v.status === "Done" && (
                          <Button variant="ghost" size="icon-sm" title="Download">
                            <Download className="size-3" />
                          </Button>
                        )}
                      </>
                    }
                  />
                );
              })}
            </div>
          </div>

          <div className="rise grid gap-4 lg:grid-cols-[1.4fr_1fr]">
            <Card className="p-4">
              <TypographyH3 className="m-0 mb-3 md:text-[15px]">Activity</TypographyH3>
              <div className="flex flex-col">
                {ACTIVITY.map((a, i) => (
                  <ActivityRow
                    key={i}
                    activity={a}
                    isLast={i === ACTIVITY.length - 1}
                  />
                ))}
              </div>
            </Card>
            <Card className="p-4">
              <TypographyH3 className="m-0 mb-3 flex items-center gap-1.5 md:text-[15px]">
                <Sparkles className="text-primary size-3.5" /> AI tips
              </TypographyH3>
              <div className="flex flex-col gap-2.5">
                {TIPS.map((t, i) => (
                  <div
                    key={i}
                    className="bg-muted flex gap-2.5 rounded-lg border border-border p-2.5 text-xs leading-snug text-pretty"
                  >
                    <span className="bg-accent text-accent-foreground flex size-[22px] shrink-0 items-center justify-center rounded-full font-mono text-[11px] font-semibold">
                      {i + 1}
                    </span>
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </div>
    </main>
  );
}
