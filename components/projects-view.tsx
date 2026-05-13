"use client";

import { useMemo, useState } from "react";

import {
  ArrowRight,
  Coins,
  Film,
  Layers,
  Play,
  Sparkles,
  Trash2,
  Download,
} from "lucide-react";

import { FormSelect } from "@/components/form-select";
import { ProjectVideoCard } from "@/components/project-video-card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LinkButton } from "@/components/ui/link-button";
import { Progress, ProgressIndicator, ProgressTrack } from "@/components/ui/progress";
import {
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  TypographyEyebrow,
  TypographyH2,
  TypographySmall,
} from "@/components/ui/typography";
import { useApp } from "@/providers/app-providers";
import { cn } from "@/lib/utils";

const PROJECTS = [
  {
    id: 1,
    title: "Midnight Dreams",
    genre: "Pop",
    style: "Cinematic",
    status: "Done" as const,
    scenes: "12",
    sceneTotal: 12,
    scenesDone: 12,
    duration: "3m 24s",
    credits: 420,
    updated: "2 days ago",
    updatedSort: 2,
    palette: ["#dcc9b0", "#a3825e", "#3d2a1a"],
  },
  {
    id: 2,
    title: "Summer Vibes",
    genre: "RnB",
    style: "Anime",
    status: "Processing" as const,
    scenes: "8/10",
    sceneTotal: 10,
    scenesDone: 8,
    duration: "2m 10s",
    credits: 280,
    updated: "Today",
    updatedSort: 0,
    palette: ["#f1d5a4", "#d99257", "#7c4419"],
  },
  {
    id: 3,
    title: "City Lights",
    genre: "Pop",
    style: "Cinematic",
    status: "Draft" as const,
    scenes: "0/10",
    sceneTotal: 10,
    scenesDone: 0,
    duration: "3m 04s",
    credits: 40,
    updated: "Today",
    updatedSort: 0,
    palette: ["#c2c8d4", "#7a8298", "#2a2f44"],
  },
  {
    id: 4,
    title: "Neon Rain",
    genre: "Electronic",
    style: "Neon",
    status: "Done" as const,
    scenes: "16",
    sceneTotal: 16,
    scenesDone: 16,
    duration: "4m 52s",
    credits: 580,
    updated: "5 days ago",
    updatedSort: 5,
    palette: ["#a98bff", "#5e3aa0", "#1f1042"],
  },
  {
    id: 5,
    title: "Sakura Road",
    genre: "J-Pop",
    style: "Anime",
    status: "Done" as const,
    scenes: "10",
    sceneTotal: 10,
    scenesDone: 10,
    duration: "2m 44s",
    credits: 360,
    updated: "1 week ago",
    updatedSort: 7,
    palette: ["#f8c9d4", "#e07194", "#7c2a45"],
  },
  {
    id: 6,
    title: "Desert Wind",
    genre: "Folk",
    style: "Vintage",
    status: "Processing" as const,
    scenes: "4/8",
    sceneTotal: 8,
    scenesDone: 4,
    duration: "2m 00s",
    credits: 180,
    updated: "Yesterday",
    updatedSort: 1,
    palette: ["#e5c79a", "#a37145", "#4a2911"],
  },
  {
    id: 7,
    title: "Galactic High",
    genre: "Synthpop",
    style: "3D Render",
    status: "Draft" as const,
    scenes: "0/14",
    sceneTotal: 14,
    scenesDone: 0,
    duration: "4m 10s",
    credits: 35,
    updated: "Today",
    updatedSort: 0,
    palette: ["#9ee6e0", "#3d8e96", "#0c2c3e"],
  },
  {
    id: 8,
    title: "Broken Glass",
    genre: "Rock",
    style: "Cinematic",
    status: "Done" as const,
    scenes: "10",
    sceneTotal: 10,
    scenesDone: 10,
    duration: "3m 18s",
    credits: 400,
    updated: "3 days ago",
    updatedSort: 3,
    palette: ["#cfcfcf", "#666666", "#1a1a1a"],
  },
] as const;

type Project = (typeof PROJECTS)[number];
type SortKey = "title" | "status" | "duration" | "credits" | "updatedSort";

const STATUS_FILTERS = ["All Status", "Done", "Processing", "Draft"] as const;

const SORT_PRESETS: {
  value: string;
  label: string;
  key: SortKey;
  dir: "asc" | "desc";
}[] = [
  { value: "updatedSort:asc", label: "Recently updated", key: "updatedSort", dir: "asc" },
  { value: "updatedSort:desc", label: "Oldest updated", key: "updatedSort", dir: "desc" },
  { value: "title:asc", label: "Title A–Z", key: "title", dir: "asc" },
  { value: "title:desc", label: "Title Z–A", key: "title", dir: "desc" },
  { value: "status:asc", label: "Status A–Z", key: "status", dir: "asc" },
  { value: "credits:desc", label: "Tokens high → low", key: "credits", dir: "desc" },
  { value: "credits:asc", label: "Tokens low → high", key: "credits", dir: "asc" },
  { value: "duration:asc", label: "Duration short → long", key: "duration", dir: "asc" },
  { value: "duration:desc", label: "Duration long → short", key: "duration", dir: "desc" },
];

function MiniStat({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color?: string;
}) {
  return (
    <div className="flex items-baseline gap-1 font-mono text-xs">
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-semibold" style={{ color: color ?? undefined }}>
        {value}
      </span>
    </div>
  );
}

function ProjectActions({
  project: p,
}: {
  project: Project;
}) {
  if (p.status === "Done")
    return (
      <div className="flex gap-1">
        <LinkButton href="/agent" variant="outline" size="xs">
          <Play className="size-3" /> Open
        </LinkButton>
        <Button variant="ghost" size="icon-sm" title="Download">
          <Download className="size-3" />
        </Button>
      </div>
    );
  if (p.status === "Processing")
    return (
      <div className="flex gap-1">
        <LinkButton href="/agent" size="xs">
          <ArrowRight className="size-3" /> Continue
        </LinkButton>
        <LinkButton href="/agent" variant="ghost" size="icon-sm" title="View">
          <Layers className="size-3" />
        </LinkButton>
      </div>
    );
  return (
    <div className="flex gap-1">
      <LinkButton href="/agent" size="xs">
        <ArrowRight className="size-3" /> Continue
      </LinkButton>
      <Button variant="ghost" size="icon-sm" title="Delete">
        <Trash2 className="size-3" />
      </Button>
    </div>
  );
}

function ProjectCard({
  project: p,
  selected,
  onSelect,
}: {
  project: Project;
  selected: boolean;
  onSelect: () => void;
}) {
  return (
    <ProjectVideoCard
      title={p.title}
      palette={p.palette}
      duration={p.duration}
      sceneCount={p.sceneTotal}
      status={p.status}
      metaLine={`${p.scenes} scenes · ${p.duration} · ${p.credits} token · ${p.updated}`}
      metaExtra={
        <div className="flex flex-wrap items-center gap-1.5">
          <TypographySmall className="text-foreground">{p.genre}</TypographySmall>
          <span className="text-muted-foreground">·</span>
          <Badge variant="outline" className="text-[10px]">
            {p.style}
          </Badge>
        </div>
      }
      processingPulse
      selected={selected}
      onCardClick={onSelect}
      actions={<ProjectActions project={p} />}
    />
  );
}

export function ProjectsView() {
  const { credits } = useApp();
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<string>("All Status");
  const [sortKey, setSortKey] = useState<SortKey>("updatedSort");
  const [sortDir, setSortDir] = useState<"asc" | "desc">("asc");
  const [sortPreset, setSortPreset] = useState("updatedSort:asc");
  const [selected, setSelected] = useState<Project | null>(null);

  const applySortPreset = (v: string) => {
    setSortPreset(v);
    const hit = SORT_PRESETS.find((x) => x.value === v);
    if (hit) {
      setSortKey(hit.key);
      setSortDir(hit.dir);
    }
  };

  const filtered = useMemo(() => {
    let list = PROJECTS.filter((p) =>
      p.title.toLowerCase().includes(query.toLowerCase()),
    );
    if (filter !== "All Status")
      list = list.filter((p) => p.status === filter);
    return [...list].sort((a, b) => {
      const av = a[sortKey as keyof Project];
      const bv = b[sortKey as keyof Project];
      const cmp =
        typeof av === "number"
          ? (av as number) - (bv as number)
          : String(av).localeCompare(String(bv));
      return sortDir === "asc" ? cmp : -cmp;
    });
  }, [query, filter, sortKey, sortDir]);

  const counts = {
    total: PROJECTS.length,
    progress: PROJECTS.filter((p) => p.status !== "Done").length,
    completed: PROJECTS.filter((p) => p.status === "Done").length,
  };

  const statusColors = {
    Done: "border-transparent bg-[var(--ok-soft)] text-[var(--ok)]",
    Processing:
      "border-transparent bg-[var(--warn-soft)] text-[var(--warn)] gap-1",
    Draft: "",
  };

  return (
    <main className="relative flex min-h-0 min-w-0 flex-1 flex-col">
      <header className="bg-background sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b border-border px-6 sm:px-8">
        <div className="flex flex-col gap-0.5 leading-tight">
          <TypographyEyebrow>Library</TypographyEyebrow>
          <TypographyH2 className="text-xl italic md:text-xl">Projects</TypographyH2>
        </div>
        <div className="ml-auto flex items-center gap-2">
          <Badge variant="outline" className="font-mono text-xs">
            <Coins className="text-primary size-3" /> {credits} token
          </Badge>
          <LinkButton href="/agent" size="sm">
            <Sparkles className="size-3.5" /> New Project
          </LinkButton>
        </div>
      </header>

      <div className="min-h-0 flex-1 overflow-y-auto overflow-x-hidden px-6 py-7 sm:px-8">
        <div className="mx-auto flex max-w-[1240px] flex-col gap-4">
          <div className="rise flex flex-wrap items-center gap-3">
            <div className="w-full sm:w-[280px]">
              <div className="relative">
                <Film className="text-muted-foreground absolute top-2.5 left-2.5 size-3.5" />
                <Input
                  className="pl-8"
                  placeholder="Search by project name…"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                />
              </div>
            </div>
            <div className="w-full sm:w-[180px]">
              <FormSelect
                value={filter}
                onChange={(v) => setFilter(v)}
                options={[...STATUS_FILTERS]}
              />
            </div>
            <div className="w-full sm:w-[220px]">
              <FormSelect
                value={sortPreset}
                onChange={(v) => applySortPreset(v)}
                options={SORT_PRESETS.map(({ value, label }) => ({
                  value,
                  label,
                }))}
              />
            </div>
            <div className="ml-auto flex flex-wrap items-center gap-4 font-mono text-xs">
              <MiniStat label="Total" value={counts.total} />
              <MiniStat
                label="In Progress"
                value={counts.progress}
                color="var(--warn)"
              />
              <MiniStat
                label="Completed"
                value={counts.completed}
                color="var(--ok)"
              />
            </div>
          </div>

          {filtered.length === 0 ? (
            <p className="text-muted-foreground rise py-16 text-center text-sm">
              No projects match your filters.
            </p>
          ) : (
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {filtered.map((p) => (
                <div key={p.id} className="rise">
                  <ProjectCard
                    project={p}
                    selected={selected?.id === p.id}
                    onSelect={() => setSelected(p)}
                  />
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <Sheet open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <SheetContent
          side="right"
          className="flex w-[360px] flex-col gap-0 p-0 sm:max-w-[360px]"
        >
          {selected && (
            <>
              <SheetHeader className="border-b border-border p-4">
                <div className="flex items-center gap-2">
                  <span className="text-muted-foreground font-mono text-[10.5px] tracking-wide uppercase">
                    Project
                  </span>
                  <Badge
                    variant="outline"
                    className={cn("text-[10px]", statusColors[selected.status])}
                  >
                    {selected.status}
                  </Badge>
                </div>
                <SheetTitle className="pr-8 text-left font-sans text-2xl font-semibold">
                  {selected.title}
                </SheetTitle>
              </SheetHeader>
              <div className="flex flex-1 flex-col gap-4 overflow-y-auto p-4">
                <div
                  className="scene-thumb relative"
                  style={{
                    background: `linear-gradient(155deg, ${selected.palette[0]} 0%, ${selected.palette[1]} 60%, ${selected.palette[2]} 100%)`,
                  }}
                >
                  <div className="scene-thumb-stripes" />
                  <div
                    className="pointer-events-none absolute inset-0"
                    style={{
                      boxShadow: "inset 0 0 60px rgba(0,0,0,0.15)",
                    }}
                  />
                  <div className="absolute top-2.5 left-2.5 font-mono text-[10.5px] font-medium tracking-wide text-white/85">
                    {selected.style.toUpperCase()}
                  </div>
                </div>
                <div className="border-border bg-border grid grid-cols-2 gap-px overflow-hidden rounded-lg border">
                  {(
                    [
                      ["Genre", selected.genre],
                      ["Style", selected.style],
                      ["Aspect", "16:9"],
                      ["AI Model", "Seedance 2.0"],
                      ["Duration", selected.duration],
                      ["Created", "3 days ago"],
                    ] as const
                  ).map(([k, v]) => (
                    <div key={k} className="bg-card p-2.5">
                      <div className="text-muted-foreground text-[10px] font-medium tracking-wide uppercase">
                        {k}
                      </div>
                      <div
                        className={cn(
                          "mt-0.5 text-xs",
                          k === "Duration" && "font-mono",
                        )}
                      >
                        {v}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex flex-col gap-1.5">
                  <div className="flex justify-between text-xs">
                    <span className="text-muted-foreground">
                      Generation progress
                    </span>
                    <span className="font-mono">
                      {selected.scenesDone} of {selected.sceneTotal}
                    </span>
                  </div>
                  <Progress
                    value={Math.round(
                      (selected.scenesDone / selected.sceneTotal) * 100,
                    )}
                  >
                    <ProgressTrack className="h-2">
                      <ProgressIndicator />
                    </ProgressTrack>
                  </Progress>
                </div>
                <div>
                  <div className="mb-2 text-xs font-medium">
                    Token breakdown
                  </div>
                  <div className="flex flex-col gap-1.5 text-xs">
                    {(
                      [
                        ["Planning", "45 token", "var(--ok)"],
                        [
                          "Images",
                          `${Math.round(selected.credits * 0.18)} token`,
                          "var(--info)",
                        ],
                        [
                          "Lipsync",
                          `${Math.round(selected.credits * 0.5)} token`,
                          "var(--primary)",
                        ],
                        [
                          "Cinematic",
                          `${Math.round(selected.credits * 0.32)} token`,
                          "var(--warn)",
                        ],
                      ] as const
                    ).map(([k, v, dot]) => (
                      <div key={k} className="flex items-center gap-2">
                        <span
                          className="size-1.5 rounded-full"
                          style={{ background: dot }}
                        />
                        <span className="text-muted-foreground flex-1">{k}</span>
                        <span className="font-mono">{v}</span>
                      </div>
                    ))}
                    <div className="bg-border my-1 h-px" />
                    <div className="flex justify-between text-sm font-semibold">
                      <span>Total spent</span>
                      <span className="text-primary font-mono">
                        {selected.credits} token
                      </span>
                    </div>
                  </div>
                </div>
              </div>
              <SheetFooter className="border-t border-border p-3.5">
                <LinkButton href="/agent" className="w-full text-center">
                  <ArrowRight className="size-3.5" /> Open in AI Agent
                </LinkButton>
              </SheetFooter>
            </>
          )}
        </SheetContent>
      </Sheet>
    </main>
  );
}
