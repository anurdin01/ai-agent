"use client";

import { useRef, useState } from "react";

import {
  AudioWaveform,
  Clapperboard,
  Coins,
  Layers,
  MessageSquare,
  Send,
  Sparkles,
  User,
  UserRound,
} from "lucide-react";

import { AgentLogView } from "@/components/agent/agent-log-view";
import {
  ConfigPanel,
  type AgentConfig,
} from "@/components/agent/config-panel";
import {
  CreditBreakdownView,
  SceneCardView,
  ScenePlaceholders,
  StoryboardHeaderView,
} from "@/components/agent/storyboard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  TypographyDisplay,
  TypographyH3,
  TypographyLarge,
  TypographyLead,
  TypographyMuted,
  TypographyP,
  TypographySmall,
} from "@/components/ui/typography";
import { DEMO_LOG, SCENES, creditBreakdown } from "@/lib/demo-data";
import { useApp } from "@/providers/app-providers";
import { cn } from "@/lib/utils";

const DEFAULT_CONFIG: AgentConfig = {
  audioUrl: "https://suno.com/song/slow-tides",
  lyrics: "",
  videoPrompt:
    "Quiet melancholic morning that swells into a hopeful final chorus. A young woman alone in a sunlit vintage apartment. Restrained color, intimate camera, occasional symbolic cutaways (rain, ocean, a photograph).",
  character: "Young woman, long black hair, ivory linen dress.",
  aspect: "16:9",
  style: "Cinematic",
  transition: "Cut",
  sceneCount: 14,
  maxDuration: 10,
  planningModel: "Claude Sonnet 4.5",
  imageModel: "Google Nano Banana",
  lipsyncModel: "Seedance 2.0",
};

type Phase = "idle" | "analyzing" | "drafted" | "approved";

function AgentTopBar({ phase, credits }: { phase: Phase; credits: number }) {
  const phaseLabel = {
    idle: "Ready",
    analyzing: "Analyzing…",
    drafted: "Draft ready · awaiting approval",
    approved: "Approved · generate per scene",
  }[phase];

  const phaseBadgeClass = {
    idle: "bg-muted text-muted-foreground",
    analyzing: "border-transparent bg-[var(--info-soft)] text-[var(--info)]",
    drafted: "border-transparent bg-[var(--warn-soft)] text-[var(--warn)]",
    approved: "border-transparent bg-[var(--ok-soft)] text-[var(--ok)]",
  }[phase];

  return (
    <header className="bg-background sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b border-border px-6">
      <div className="flex items-center gap-2">
        <TypographyLarge className="text-lg font-semibold italic">
          New project
        </TypographyLarge>
        <Badge variant="outline" className={cn("text-[10.5px]", phaseBadgeClass)}>
          {phaseLabel}
        </Badge>
      </div>
      <div className="ml-auto flex items-center gap-2">
        <Badge variant="outline" className="font-mono text-[10.5px]">
          <Coins className="text-primary size-3" />
          {credits} tokens
        </Badge>
        <div className="bg-border hidden h-5 w-px sm:block" />
        <Button variant="ghost" size="sm" className="hidden sm:inline-flex">
          <MessageSquare className="size-3.5" />
          Chat history
        </Button>
        <Button size="sm">
          <UserRound className="size-3.5" /> Save project
        </Button>
      </div>
    </header>
  );
}

function EmptyState({ onRun }: { onRun: () => void }) {
  return (
    <div className="mx-auto flex max-w-[760px] flex-col gap-4 py-10">
      <Badge variant="outline" className="font-mono text-[10.5px] w-fit">
        STORYBOARD AGENT · v1.4
      </Badge>
      <TypographyDisplay className="max-w-none text-5xl leading-[1.05]">
        Turn any song into a <em>shot-by-shot</em> music video plan.
      </TypographyDisplay>
      <TypographyLead className="max-w-xl">
        Upload audio and a character reference. The agent transcribes structure,
        maps the emotional arc, and drafts a complete storyboard — timestamped,
        costed, model-routed. Review before a single token is spent on
        generation.
      </TypographyLead>
      <div className="flex flex-wrap items-center gap-2.5 pt-1">
        <Button size="lg" onClick={onRun}>
          <Sparkles className="size-3.5" /> Run demo on &quot;Slow Tides&quot;
        </Button>
        <TypographyMuted className="text-xs">or edit the inputs in the left panel</TypographyMuted>
      </div>
      <div className="grid gap-3 pt-6 sm:grid-cols-3">
        {[
          {
            Icon: AudioWaveform,
            title: "Audio analysis",
            body: "Structure, BPM, vocal sections, emotional arc.",
          },
          {
            Icon: Layers,
            title: "Scene routing",
            body: "Lipsync vs cinematic, model-matched per scene.",
          },
          {
            Icon: Coins,
            title: "Costs upfront",
            body: "Per-scene token estimate before generation.",
          },
        ].map(({ Icon, title, body }) => (
          <Card key={title} className="p-4">
            <Icon className="text-primary size-4" />
            <TypographyH3 className="mt-2 md:text-[15px]">{title}</TypographyH3>
            <TypographySmall className="mt-1 leading-relaxed">
              {body}
            </TypographySmall>
          </Card>
        ))}
      </div>
    </div>
  );
}

function UserBubble({ config }: { config: AgentConfig }) {
  return (
    <div className="flex justify-end gap-3">
      <Card className="bg-muted max-w-[70%] border-border p-3.5">
        <div className="mb-2 flex flex-wrap items-center gap-2">
          <TypographyLarge className="text-xs font-semibold">You</TypographyLarge>
          <Badge variant="outline" className="font-mono text-[10px]">
            {config.style}
          </Badge>
          <Badge variant="outline" className="font-mono text-[10px]">
            {config.aspect}
          </Badge>
          <Badge variant="outline" className="font-mono text-[10px]">
            ~{config.sceneCount} scenes
          </Badge>
        </div>
        <TypographyP className="text-pretty leading-relaxed">
          Plan a music video for the song at{" "}
          <code className="bg-card rounded border border-border px-1 py-0.5 font-mono text-xs">
            {config.audioUrl}
          </code>
          . {config.videoPrompt}
        </TypographyP>
      </Card>
      <div className="bg-muted text-muted-foreground flex size-8 shrink-0 items-center justify-center rounded-full border border-border">
        <User className="size-3.5" />
      </div>
    </div>
  );
}

function AgentSection({
  logLive,
  liveIndex,
  logRef,
  config,
}: {
  logLive: typeof DEMO_LOG;
  liveIndex: number;
  logRef: React.RefObject<HTMLDivElement | null>;
  config: AgentConfig;
}) {
  return (
    <div className="flex flex-col gap-3.5">
      <UserBubble config={config} />
      <div className="flex gap-3">
        <div className="bg-foreground text-background flex size-8 shrink-0 items-center justify-center rounded-full">
          <Clapperboard className="size-[15px]" strokeWidth={2} />
        </div>
        <Card className="min-w-0 flex-1 py-4 pr-4 pl-4">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <TypographyLarge className="text-xs font-semibold">
              MusicGen Agent
            </TypographyLarge>
            <Badge variant="outline" className="font-mono text-[10px]">
              {config.planningModel}
            </Badge>
            <Badge variant="outline" className="font-mono text-[10px]">
              {config.imageModel}
            </Badge>
            <span className="text-muted-foreground ml-auto font-mono text-[11px]">
              just now
            </span>
          </div>
          <AgentLogView entries={[...logLive]} liveIndex={liveIndex} />
          <div ref={logRef} />
        </Card>
      </div>
    </div>
  );
}

function RevisionPrompt({ phase }: { phase: Phase }) {
  const [val, setVal] = useState("");
  if (phase === "idle") return null;
  return (
    <Card>
      <CardHeader className="flex flex-col gap-2 space-y-0 pb-2">
        <div className="flex items-center gap-1.5 text-sm font-semibold">
          <MessageSquare className="text-primary size-3.5" />
          Revise the storyboard
        </div>
        <TypographySmall className="leading-relaxed">
          Tell the agent which scenes to change, or type{" "}
          <span className="font-mono text-foreground">APPROVE</span> to lock the
          plan.
        </TypographySmall>
      </CardHeader>
      <CardContent className="flex flex-col gap-2">
        <div className="flex flex-col gap-2 sm:flex-row">
          <div className="relative min-w-0 flex-1">
            <MessageSquare className="text-muted-foreground absolute top-2.5 left-2.5 size-3.5" />
            <Input
              className="pl-8"
              value={val}
              onChange={(e) => setVal(e.target.value)}
              placeholder='e.g. "Revise scene 7: medium shot instead of close-up"'
            />
          </div>
          <Button size="sm" className="shrink-0">
            <Send className="size-3" /> Send
          </Button>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {[
            "Make scene 11 darker",
            "Swap cinematic in scene 8 → lipsync",
            "Tighten timing to 8s per scene",
            "Re-route cinematic to Pika 2.2",
          ].map((s) => (
            <Button key={s} variant="secondary" size="xs" className="h-7 text-[11.5px]">
              {s}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

export function AgentPageView() {
  const { credits, setCredits } = useApp();
  const [config, setConfig] = useState(DEFAULT_CONFIG);
  const [phase, setPhase] = useState<Phase>("idle");
  const [logLive, setLogLive] = useState<typeof DEMO_LOG>([]);
  const [liveIndex, setLiveIndex] = useState(-1);
  const [scenesVisible, setScenesVisible] = useState(0);
  const [generated, setGenerated] = useState<Record<number, "queued" | "generated">>(
    {},
  );
  const logRef = useRef<HTMLDivElement>(null);

  const runAnalysis = () => {
    if (phase !== "idle") return;
    setPhase("analyzing");
    setLogLive([]);
    setLiveIndex(-1);
    setScenesVisible(0);

    const streamLog = (i: number) => {
      if (i >= DEMO_LOG.length) {
        streamScenes(0);
        return;
      }
      const entry = DEMO_LOG[i];
      setLogLive((prev) => [...prev, entry]);
      setLiveIndex(i);
      const dur = entry.dur ?? 900;
      setTimeout(() => {
        setLiveIndex(-1);
        setTimeout(() => streamLog(i + 1), 180);
      }, dur);
    };
    const streamScenes = (i: number) => {
      if (i >= SCENES.length) {
        setPhase("drafted");
        return;
      }
      setScenesVisible((v) => Math.max(v, i + 1));
      setTimeout(() => streamScenes(i + 1), 120);
    };
    setTimeout(() => streamLog(0), 50);
  };

  const onApprove = () => {
    setPhase("approved");
    setLogLive((prev) => [
      ...prev,
      {
        kind: "approved" as const,
        label: "Storyboard locked",
        body: "You can now generate scenes individually using the Generate button on each card. Tokens will be deducted per scene.",
      },
    ]);
  };

  const onGenerate = (scene: (typeof SCENES)[0]) => {
    if (generated[scene.n]) return;
    if (credits < scene.credits) return;
    setGenerated((g) => ({ ...g, [scene.n]: "queued" }));
    setTimeout(() => {
      setGenerated((g) => ({ ...g, [scene.n]: "generated" }));
      setCredits((c) => c - scene.credits);
      setLogLive((prev) => [
        ...prev,
        {
          kind: "done" as const,
          label: `Scene ${scene.n} generated`,
          body: `${scene.credits} token deducted · ${scene.model} · ${scene.dur}s`,
        },
      ]);
    }, 1500);
  };

  const sceneList = SCENES.slice(0, scenesVisible);
  const totalEst = creditBreakdown(SCENES).total;
  const generatedCredits = Object.entries(generated)
    .filter(([, s]) => s === "generated")
    .reduce((a, [n]) => {
      const sc = SCENES.find((x) => x.n === Number(n));
      return a + (sc?.credits ?? 0);
    }, 0);
  const storyboardAvailable = credits + generatedCredits;

  return (
    <div className="flex min-h-0 flex-1">
      <ConfigPanel
        config={config}
        setConfig={setConfig}
        onSubmit={runAnalysis}
        running={phase === "analyzing"}
        submitted={phase !== "idle" && phase !== "analyzing"}
        credits={credits}
      />
      <main className="flex min-h-0 min-w-0 flex-1 flex-col">
        <AgentTopBar phase={phase} credits={credits} />
        <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-6 pb-8 sm:px-9">
          {phase === "idle" && <EmptyState onRun={runAnalysis} />}
          {phase !== "idle" && (
            <div className="mx-auto flex max-w-[1200px] flex-col gap-7 py-7">
              <AgentSection
                logLive={logLive}
                liveIndex={liveIndex}
                logRef={logRef}
                config={config}
              />
              {scenesVisible > 0 && (
                <div className="flex flex-col gap-4">
                  <StoryboardHeaderView
                    scenes={SCENES}
                    totalCredits={totalEst}
                    available={storyboardAvailable}
                    onApprove={onApprove}
                    approved={phase === "approved"}
                    generatedCount={
                      Object.values(generated).filter((s) => s === "generated")
                        .length
                    }
                  />
                  <div className="grid gap-4 [grid-template-columns:repeat(auto-fill,minmax(360px,1fr))]">
                    {sceneList.map((s) => (
                      <div key={s.n} className="rise">
                        <SceneCardView
                          scene={s}
                          aspectRatio={config.aspect}
                          status={generated[s.n]}
                          onGenerate={() => onGenerate(s)}
                          onEdit={() => {}}
                          onRegen={() => {}}
                        />
                      </div>
                    ))}
                    {scenesVisible < SCENES.length && (
                      <ScenePlaceholders
                        count={SCENES.length - scenesVisible}
                        aspect={config.aspect}
                      />
                    )}
                  </div>
                  {scenesVisible === SCENES.length && (
                    <div className="mt-2 grid gap-4 md:grid-cols-[1fr_360px]">
                      <RevisionPrompt phase={phase} />
                      <CreditBreakdownView scenes={SCENES} available={600} />
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
