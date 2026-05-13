"use client";

import { useState } from "react";

import {
  Check,
  CheckCircle,
  ChevronRight,
  CircleAlert,
  Clock,
  Coins,
  Film,
  Pencil,
  Play,
  RefreshCw,
  Sparkles,
  User,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import {
  TypographyEyebrow,
  TypographyH2,
  TypographyLarge,
  TypographyP,
  TypographySmall,
} from "@/components/ui/typography";
import { DEMO_SONG, type Scene, creditBreakdown } from "@/lib/demo-data";
import { cn } from "@/lib/utils";

function SceneThumbnail({
  scene,
  aspectRatio,
}: {
  scene: Scene;
  aspectRatio: string;
}) {
  const [c1, c2, c3] = scene.palette;
  const aspectClass =
    aspectRatio === "9:16"
      ? "aspect-9-16"
      : aspectRatio === "1:1"
        ? "aspect-1-1"
        : "";
  return (
    <div
      className={cn("scene-thumb", aspectClass)}
      style={{
        background: `linear-gradient(155deg, ${c1} 0%, ${c2} 60%, ${c3} 100%)`,
      }}
    >
      <div className="scene-thumb-stripes" />
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          boxShadow:
            "inset 0 0 0 1px rgba(255,255,255,0.18), inset 0 0 80px rgba(0,0,0,0.18)",
        }}
      />
      <div className="absolute top-2 left-2 font-mono text-[10.5px] font-medium tracking-wide text-white/85">
        SCN {String(scene.n).padStart(2, "0")}
      </div>
      <div className="absolute top-2 right-2 font-mono text-[10.5px] font-medium tracking-wide text-white/85">
        {scene.start}–{scene.end}
      </div>
      <div className="absolute right-2 bottom-2 left-2 pr-20 font-mono text-[10.5px] leading-snug font-medium tracking-wide text-white/92">
        {scene.location}
      </div>
      <div className="absolute right-2 bottom-2 inline-flex items-center gap-1 rounded bg-black/45 px-1.5 py-0.5 font-mono text-[10.5px] font-medium tracking-wide text-white backdrop-blur-sm">
        {scene.type === "lipsync" ? (
          <>
            <User className="size-2.5" /> LIPSYNC
          </>
        ) : (
          <>
            <Film className="size-2.5" /> CINEMATIC
          </>
        )}
      </div>
    </div>
  );
}

export function SceneCardView({
  scene,
  aspectRatio,
  onRegen,
  onEdit,
  onGenerate,
  status,
}: {
  scene: Scene;
  aspectRatio: string;
  onRegen: () => void;
  onEdit: () => void;
  onGenerate: () => void;
  status?: "queued" | "generated";
}) {
  const isLipsync = scene.type === "lipsync";
  const [promptOpen, setPromptOpen] = useState(false);

  return (
    <Card className="hover:border-primary/20 flex flex-col overflow-hidden transition-shadow hover:shadow-md py-0">
      <div className="p-2.5 pb-0">
        <SceneThumbnail scene={scene} aspectRatio={aspectRatio} />
      </div>
      <CardContent className="flex flex-col gap-2 p-3">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <span className="text-muted-foreground font-mono text-[11px] font-medium">
              {String(scene.n).padStart(2, "0")}
            </span>
            <Badge
              variant="outline"
              className={cn(
                "text-[10px]",
                isLipsync
                  ? "border-transparent bg-accent text-accent-foreground"
                  : "border-transparent bg-[var(--info-soft)] text-[var(--info)]",
              )}
            >
              {isLipsync ? "LIPSYNC" : "CINEMATIC"}
            </Badge>
            <span className="text-muted-foreground text-xs">{scene.section}</span>
          </div>
          {status === "generated" && (
            <Badge className="gap-0.5 border-transparent bg-[var(--ok-soft)] text-[var(--ok)] text-[10px]">
              <Check className="size-2.5" /> generated
            </Badge>
          )}
          {status === "queued" && (
            <Badge
              variant="outline"
              className="border-transparent bg-[var(--warn-soft)] text-[var(--warn)] text-[10px]"
            >
              queued
            </Badge>
          )}
        </div>

        <div className="text-muted-foreground flex flex-wrap items-center gap-2 font-mono text-[11.5px]">
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3" /> {scene.start}–{scene.end}
          </span>
          <span className="text-muted-foreground/80">· {scene.dur}s</span>
          <span className="text-muted-foreground/80 ml-auto">{scene.location}</span>
        </div>

        <TypographyP className="text-pretty leading-relaxed">
          {scene.description}
        </TypographyP>

        <div>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => setPromptOpen((o) => !o)}
            className="text-muted-foreground hover:text-foreground h-auto justify-start gap-1 px-0 py-1 text-xs font-medium"
          >
            <ChevronRight
              className={cn(
                "size-3 transition-transform",
                promptOpen && "rotate-90",
              )}
            />
            {promptOpen ? "Hide" : "Show"} generation prompt
          </Button>
          {promptOpen && (
            <pre className="bg-muted text-muted-foreground rise mt-1.5 rounded-md border border-border p-2.5 font-mono text-[11.5px] leading-relaxed whitespace-pre-wrap">
              {scene.prompt}
            </pre>
          )}
        </div>

        <div className="border-border mt-1 flex flex-wrap items-center gap-1.5 border-t border-dashed pt-2.5">
          <Badge variant="outline" className="font-mono text-[10px]">
            {scene.model}
          </Badge>
          <Badge variant="secondary" className="font-mono text-[10px]">
            <Coins className="size-2.5" />
            {scene.credits} token
          </Badge>
          <div className="ml-auto flex gap-1">
            <Button variant="ghost" size="icon-sm" onClick={onEdit} title="Revise scene">
              <Pencil className="size-3" />
            </Button>
            <Button variant="ghost" size="icon-sm" onClick={onRegen} title="Regenerate prompt">
              <RefreshCw className="size-3" />
            </Button>
            <Button
              variant={status === "generated" ? "outline" : "default"}
              size="xs"
              onClick={onGenerate}
              disabled={status === "generated"}
            >
              {status === "generated" ? (
                <>
                  <Play className="size-3" /> Preview
                </>
              ) : (
                <>
                  <Sparkles className="size-3" /> Generate
                </>
              )}
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function Stat({
  label,
  value,
  accent,
  mono,
}: {
  label: string;
  value: React.ReactNode;
  accent?: "accent" | "info";
  mono?: boolean;
}) {
  const color =
    accent === "accent"
      ? "text-primary"
      : accent === "info"
        ? "text-[var(--info)]"
        : "text-foreground";
  return (
    <div className="flex min-w-[60px] flex-col items-end">
      <TypographyEyebrow className="text-[10.5px]">
        {label}
      </TypographyEyebrow>
      <span
        className={cn("text-lg font-semibold", color, mono && "font-mono")}
      >
        {value}
      </span>
    </div>
  );
}

export function StoryboardHeaderView({
  scenes,
  totalCredits,
  available,
  onApprove,
  approved,
  generatedCount,
}: {
  scenes: Scene[];
  totalCredits: number;
  available: number;
  onApprove: () => void;
  approved: boolean;
  generatedCount: number;
}) {
  const remaining =
    available -
    (generatedCount > 0
      ? scenes.slice(0, generatedCount).reduce((a, s) => a + s.credits, 0)
      : 0);

  return (
    <Card>
      <CardHeader className="flex flex-col gap-3 space-y-0">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div>
            <div className="mb-1 flex flex-wrap items-center gap-2">
              <Badge className="font-mono text-[10px]">STORYBOARD DRAFT</Badge>
              {approved && (
                <Badge className="gap-0.5 border-transparent bg-[var(--ok-soft)] text-[var(--ok)] text-[10px]">
                  <CheckCircle className="size-2.5" /> approved
                </Badge>
              )}
            </div>
            <TypographyH2 className="text-3xl font-normal md:text-3xl">
              “{DEMO_SONG.title}”
            </TypographyH2>
            <TypographySmall className="mt-1">{DEMO_SONG.duration} · {DEMO_SONG.genre} · {DEMO_SONG.bpm} BPM</TypographySmall>
          </div>
          <div className="flex flex-wrap items-center gap-3 sm:gap-4">
            <Stat label="Scenes" value={scenes.length} />
            <Stat
              label="Lipsync"
              value={scenes.filter((s) => s.type === "lipsync").length}
              accent="accent"
            />
            <Stat
              label="Cinematic"
              value={scenes.filter((s) => s.type === "cinematic").length}
              accent="info"
            />
            <Stat label="Est. cost" value={`${totalCredits} token`} mono />
          </div>
        </div>

        {!approved && (
          <div className="bg-muted flex flex-wrap items-center gap-2 rounded-lg border border-border p-2.5">
            <TypographySmall className="min-w-[200px] flex-1 leading-relaxed">
              Review the storyboard below. You can revise any scene before
              generation. Generation only runs when you approve and use{" "}
              <strong className="text-foreground">Generate</strong> on individual
              scenes.
            </TypographySmall>
            <Button variant="outline" size="sm">
              <Pencil className="size-3" /> Revise all
            </Button>
            <Button size="sm" onClick={onApprove}>
              <CheckCircle className="size-3" /> APPROVE
            </Button>
          </div>
        )}
        {approved && (
          <div className="bg-accent flex flex-wrap items-center gap-2 rounded-lg p-2.5">
            <CheckCircle className="text-primary size-3.5 shrink-0" />
            <TypographySmall className="text-accent-foreground flex-1 leading-relaxed">
              Storyboard locked. Generate scenes individually — tokens deduct per
              scene.
            </TypographySmall>
            <Badge variant="outline" className="font-mono text-xs">
              <Coins className="size-3" />
              {remaining} / {available} token remaining
            </Badge>
          </div>
        )}
      </CardHeader>
    </Card>
  );
}

export function CreditBreakdownView({
  scenes,
  available,
}: {
  scenes: Scene[];
  available: number;
}) {
  const b = creditBreakdown(scenes);
  const remaining = available - b.total;
  const insufficient = remaining < 0;
  const rows: [string, string][] = [
    ["AI planning & storyboard", `~${b.planningCr} token`],
    [`Image generation · ${scenes.length} scenes × 8 token`, `${b.imageCr} token`],
    [`Lipsync · ${b.lipsync.length} × 25 token`, `${b.lipsyncCr} token`],
    [
      `Cinematic · ${b.cinematic.length} scenes (mixed models)`,
      `${b.cinematicCr} token`,
    ],
  ];

  return (
    <Card className="py-0">
      <CardContent className="flex flex-col gap-2.5 p-4 pt-4">
        <div className="flex items-center gap-1.5">
          <Coins className="text-primary size-3.5" />
          <TypographyLarge className="text-sm">Total estimate breakdown</TypographyLarge>
        </div>
        <div className="flex flex-col gap-1.5">
          {rows.map(([label, val]) => (
            <div key={label} className="flex justify-between text-xs">
              <span className="text-muted-foreground">{label}</span>
              <span className="font-mono">{val}</span>
            </div>
          ))}
        </div>
        <div className="bg-border h-px" />
        <div className="flex items-center justify-between text-sm font-semibold">
          <span>TOTAL</span>
          <span className="text-primary font-mono text-lg">~{b.total} token</span>
        </div>
        <div className="flex flex-col gap-1">
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">Tokens available</span>
            <span className="font-mono">{available} token</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-muted-foreground">After this project</span>
            <span
              className="font-mono"
              style={{
                color: insufficient ? "var(--destructive)" : "var(--ok)",
              }}
            >
              {remaining} token
            </span>
          </div>
        </div>
        {insufficient && (
          <div className="bg-[var(--warn-soft)] text-[var(--warn)] flex gap-2 rounded-lg border border-[var(--warn)] p-2.5 text-xs">
            <CircleAlert className="mt-0.5 size-3.5 shrink-0" />
            <span>
              Estimated cost exceeds available tokens by{" "}
              <strong>{Math.abs(remaining)} token</strong>. Suggestion: reduce scene
              count to ~10 or top up before proceeding.
            </span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

export function ScenePlaceholders({
  count,
  aspect,
}: {
  count: number;
  aspect: string;
}) {
  return (
    <>
      {Array.from({ length: count }).map((_, i) => (
        <Card key={`ph-${i}`} className="p-2.5">
          <div
            className={cn(
              "scene-thumb bg-muted relative",
              aspect === "9:16" && "aspect-9-16",
            )}
          >
            <div className="shimmer absolute inset-0" />
          </div>
          <div className="flex flex-col gap-2 px-0.5 pt-3 pb-1">
            <div className="bg-muted h-3 w-3/5 rounded" />
            <div className="bg-muted h-2.5 w-[90%] rounded" />
            <div className="bg-muted h-2.5 w-2/5 rounded" />
          </div>
        </Card>
      ))}
    </>
  );
}
