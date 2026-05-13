"use client";

import { Check, Link2, Sparkles, Upload, Video } from "lucide-react";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { TypographyEyebrow, TypographySmall } from "@/components/ui/typography";
import { FormSelect } from "@/components/form-select";
import { cn } from "@/lib/utils";

export interface AgentConfig {
  audioUrl: string;
  lyrics: string;
  videoPrompt: string;
  character: string;
  aspect: string;
  style: string;
  transition: string;
  sceneCount: number;
  maxDuration: number;
  planningModel: string;
  imageModel: string;
  lipsyncModel: string;
}

const STYLES = [
  "Cinematic",
  "Anime",
  "3D Render",
  "Vintage",
  "Neon",
  "Minimalist",
];

const SCENE_COUNT_OPTIONS = [
  { value: "6", line: "~6 scenes", detail: "Short, <2 min" },
  { value: "10", line: "~10 scenes", detail: "Medium, 2–4 min" },
  { value: "14", line: "~14 scenes", detail: "Long, 4–6 min" },
  { value: "20", line: "~20 scenes", detail: "Extended" },
] as const;

function SectionLabel({ n, title }: { n: string; title: string }) {
  return (
    <div className="flex items-center gap-2">
      <TypographyEyebrow className="font-mono normal-case tracking-normal">
        {n}
      </TypographyEyebrow>
      <span className="text-foreground text-[11.5px] font-semibold tracking-wide uppercase">
        {title}
      </span>
      <div className="bg-border h-px min-w-4 flex-1" />
    </div>
  );
}

function Field({
  label,
  hint,
  children,
}: {
  label: React.ReactNode;
  hint?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label
        className={cn(
          "text-muted-foreground text-[11.5px] font-medium tracking-wide",
          typeof label === "string" && "uppercase",
        )}
      >
        {label}
      </Label>
      {children}
      {hint && (
        <p className="text-muted-foreground text-[11.5px]">{hint}</p>
      )}
    </div>
  );
}

export function ConfigPanel({
  config,
  setConfig,
  onSubmit,
  running,
  submitted,
  credits,
}: {
  config: AgentConfig;
  setConfig: React.Dispatch<React.SetStateAction<AgentConfig>>;
  onSubmit: () => void;
  running: boolean;
  submitted: boolean;
  credits: number;
}) {
  const upd = <K extends keyof AgentConfig>(k: K, v: AgentConfig[K]) =>
    setConfig((c) => ({ ...c, [k]: v }));

  return (
    <aside className="bg-background flex h-full min-h-0 w-[340px] shrink-0 flex-col border-r border-border">
      <div className="max-h-full overflow-y-auto">
        <div className="relative p-4 flex flex-col gap-4">
          <SectionLabel n="01" title="Audio source" />
          <Field label="Suno URL or audio link">
            <div className="relative">
              <Link2 className="text-muted-foreground absolute top-2.5 left-2.5 size-3.5" />
              <Input
                className="pl-8"
                value={config.audioUrl}
                onChange={(e) => upd("audioUrl", e.target.value)}
                placeholder="https://suno.com/song/…"
              />
            </div>
          </Field>
          <Button variant="outline" size="sm" className="w-fit">
            <Upload className="size-3" /> Or upload audio file
          </Button>
          <Field label="Lyrics (optional)" hint="Paste if URL fails to fetch.">
            <Textarea
              rows={3}
              placeholder="Optional fallback lyrics…"
              value={config.lyrics}
              onChange={(e) => upd("lyrics", e.target.value)}
              className="min-h-14"
            />
          </Field>
          <Separator />
          <SectionLabel n="02" title="Character" />
          <Field label="Character reference">
            <div className="bg-card flex gap-2.5 rounded-lg border border-dashed border-border p-2">
              <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-gradient-to-br from-[#ead9c2] via-[#b89478] to-[#6b5742]">
                <div className="scene-thumb-stripes pointer-events-none absolute inset-0" />
              </div>
              <div className="flex min-w-0 flex-col gap-0.5">
                <span className="text-xs font-medium">singer-ref-01.jpg</span>
                <span className="text-muted-foreground text-xs leading-snug">
                  {config.character}
                </span>
              </div>
            </div>
          </Field>

          <Field label="Video prompt" hint="Overall mood, setting, visual story.">
            <Textarea
              value={config.videoPrompt}
              onChange={(e) => upd("videoPrompt", e.target.value)}
              className="min-h-[72px]"
            />
          </Field>

          <Separator />

          <SectionLabel n="03" title="Visual" />

          <Field label="Aspect ratio">
            <Tabs
              value={config.aspect}
              onValueChange={(v) => typeof v === "string" && v && upd("aspect", v)}
            >
              <TabsList className="grid h-9 w-full grid-cols-3 gap-0.5 p-0.5">
                {(["16:9", "9:16", "1:1"] as const).map((a) => (
                  <TabsTrigger key={a} value={a} className="h-full w-full px-1 text-xs">
                    {a}
                  </TabsTrigger>
                ))}
              </TabsList>
              {(["16:9", "9:16", "1:1"] as const).map((a) => (
                <TabsContent key={a} value={a} keepMounted className="sr-only">
                  Aspect ratio {a} selected.
                </TabsContent>
              ))}
            </Tabs>
          </Field>

          <Field label="Visual style">
            <FormSelect
              value={config.style}
              onChange={(v) => upd("style", v)}
              options={STYLES}
            />
          </Field>

          <Separator />

          <SectionLabel n="04" title="Structure" />

          <Field
            label={
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Video className="text-muted-foreground size-3.5 shrink-0" aria-hidden />
                Scene count (estimated)
              </span>
            }
          >
            <Tabs
              value={String(config.sceneCount)}
              onValueChange={(v) => v != null && upd("sceneCount", Number(v))}
            >
              <TabsList className="flex h-auto w-full flex-col items-stretch gap-0.5 p-1">
                {SCENE_COUNT_OPTIONS.map((opt) => (
                  <TabsTrigger
                    key={opt.value}
                    value={opt.value}
                    className="h-auto w-full flex-col items-stretch gap-0.5 px-2.5 py-2 text-left font-normal aria-selected:font-normal"
                  >
                    <span className="text-foreground text-xs font-medium">{opt.line}</span>
                    <span className="text-muted-foreground text-[10.5px] leading-snug font-normal">
                      {opt.detail}
                    </span>
                  </TabsTrigger>
                ))}
              </TabsList>
              {SCENE_COUNT_OPTIONS.map((opt) => (
                <TabsContent key={opt.value} value={opt.value} keepMounted className="sr-only">
                  {opt.line}, {opt.detail} estimated.
                </TabsContent>
              ))}
            </Tabs>
          </Field>

          <Field label="Max scene duration">
            <Tabs
              value={String(config.maxDuration)}
              onValueChange={(v) => v != null && upd("maxDuration", Number(v))}
            >
              <TabsList className="grid h-9 w-full grid-cols-3 gap-0.5 p-0.5">
                {(
                  [
                    ["8", "8s"],
                    ["10", "10s"],
                    ["15", "15s"],
                  ] as const
                ).map(([val, label]) => (
                  <TabsTrigger
                    key={val}
                    value={val}
                    className="h-full w-full px-1 font-mono text-xs"
                  >
                    {label}
                  </TabsTrigger>
                ))}
              </TabsList>
              {(["8", "10", "15"] as const).map((v) => (
                <TabsContent key={v} value={v} keepMounted className="sr-only">
                  Max scene duration {v} seconds.
                </TabsContent>
              ))}
            </Tabs>
          </Field>

          <Field label="Planning model" hint="Used for analysis & storyboard.">
            <FormSelect
              value={config.planningModel}
              onChange={(v) => upd("planningModel", v)}
              options={[
                "Claude Sonnet 4.5",
                "Gemini 2.5 Pro",
                "GPT-4o",
                "o3",
              ]}
            />
          </Field>

          <Field
            label="Image generation model"
            hint="Used for scene imagery & reference frames."
          >
            <FormSelect
              value={config.imageModel}
              onChange={(v) => upd("imageModel", v)}
              options={["Google Nano Banana", "OpenAI Image"]}
            />
          </Field>

          <Field label="Default lipsync model" hint="Override per scene.">
            <FormSelect
              value={config.lipsyncModel}
              onChange={(v) => upd("lipsyncModel", v)}
              options={["Seedance 2.0", "Kling Lip-sync", "Hedra Character-2"]}
              />
          </Field>
        </div>
      </div>

      <div className="bg-background border-t border-border p-3.5">
        <Button
          className="w-full"
          disabled={running || submitted}
          size={"lg"}
          onClick={onSubmit}
        >
          {running ? (
            <>
              <span className="pulse-dot" /> Analyzing audio…
            </>
          ) : submitted ? (
            <>
              <Check className="size-3.5" /> Storyboard ready
            </>
          ) : (
            <>
              <Sparkles className="size-3.5" /> Generate storyboard
            </>
          )}
        </Button>
        <TypographySmall className="mt-2 text-center font-mono text-[11px]">
          ~45 token for planning · no scene tokens yet
        </TypographySmall>
      </div>
    </aside>
  );
}
