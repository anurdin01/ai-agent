"use client";

import { useCallback, useRef, useState } from "react";

import {
  Brain,
  Check,
  Coins,
  Film,
  Link2,
  MessageSquare,
  RefreshCw,
  Settings2,
  Sparkles,
  Trash2,
  Upload,
  User,
  CircleAlert,
  Copy,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Progress, ProgressIndicator, ProgressTrack } from "@/components/ui/progress";
import { Separator } from "@/components/ui/separator";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Switch } from "@/components/ui/switch";
import { FormSelect } from "@/components/form-select";
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group";
import {
  TypographyEyebrow,
  TypographyH2,
  TypographyLarge,
  TypographyMuted,
  TypographySmall,
} from "@/components/ui/typography";
import { useApp } from "@/providers/app-providers";
import { cn } from "@/lib/utils";

const SETTINGS_SECTIONS = [
  { id: "general", label: "General", Icon: Settings2 },
  { id: "video", label: "Video Defaults", Icon: Film },
  { id: "models", label: "AI Models", Icon: Brain },
  { id: "credits", label: "Tokens & Billing", Icon: Coins },
  { id: "notifications", label: "Notifications", Icon: MessageSquare },
  { id: "account", label: "Account", Icon: User },
  { id: "api", label: "API Access", Icon: Link2 },
  { id: "danger", label: "Danger Zone", Icon: CircleAlert },
] as const;

const PLANNING_MODELS = [
  {
    id: "gemini",
    name: "Gemini 2.5 Pro",
    vendor: "Google",
    cost: "~35 token",
    strength: "Long context · Cheapest",
  },
  {
    id: "claude",
    name: "Claude Sonnet 4",
    vendor: "Anthropic",
    cost: "~45 token",
    strength: "Best reasoning · Default",
  },
  {
    id: "gpt",
    name: "GPT-4o",
    vendor: "OpenAI",
    cost: "~50 token",
    strength: "Fast · Multimodal",
  },
  {
    id: "o3",
    name: "o3",
    vendor: "OpenAI",
    cost: "~55 token",
    strength: "Hardest reasoning",
  },
] as const;

function Section({
  id,
  title,
  subtitle,
  danger,
  innerRef,
  children,
}: {
  id: string;
  title: string;
  subtitle?: string;
  danger?: boolean;
  innerRef?: React.Ref<HTMLElement>;
  children: React.ReactNode;
}) {
  return (
    <section ref={innerRef} id={id} className="rise scroll-mt-5">
      <div className="mb-3.5 flex flex-col gap-1">
        <TypographyH2
          className={cn("m-0 text-lg", danger && "text-destructive")}
        >
          {title}
        </TypographyH2>
        {subtitle && <TypographyMuted className="m-0">{subtitle}</TypographyMuted>}
      </div>
      <Card className={cn(danger && "border-destructive")}>
        <CardContent className="p-4">{children}</CardContent>
      </Card>
    </section>
  );
}

function SettingRow({
  label,
  hint,
  stack,
  children,
}: {
  label: string;
  hint?: string;
  stack?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "border-border flex gap-4 border-b border-dashed py-2.5 last:border-b-0",
        stack ? "flex-col" : "items-center",
      )}
    >
      <div className={cn("min-w-0 flex-1", stack && "mb-2")}>
        <TypographyLarge className="text-sm font-medium">{label}</TypographyLarge>
        {hint && (
          <TypographySmall className="mt-0.5">{hint}</TypographySmall>
        )}
      </div>
      {children}
    </div>
  );
}

function GeneralSettings() {
  const [language, setLanguage] = useState("English");
  const [theme, setTheme] = useState("System");
  const [autoSave, setAutoSave] = useState(true);
  const [waveform, setWaveform] = useState(true);
  const [defaultName, setDefaultName] = useState("Untitled Project");
  return (
    <div className="flex flex-col">
      <SettingRow label="Language">
        <div className="w-[220px]">
          <FormSelect
            value={language}
            onChange={setLanguage}
            options={["English", "Bahasa Indonesia", "日本語"]}
          />
        </div>
      </SettingRow>
      <SettingRow label="Theme">
        <ToggleGroup
          multiple={false}
          value={[theme]}
          onValueChange={(v) => v[0] && setTheme(v[0])}
          variant="outline"
          size="sm"
        >
          {["System", "Light", "Dark"].map((t) => (
            <ToggleGroupItem key={t} value={t} className="text-xs">
              {t}
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </SettingRow>
      <SettingRow label="Auto-save drafts" hint="Save every 5 minutes">
        <Switch checked={autoSave} onCheckedChange={setAutoSave} />
      </SettingRow>
      <SettingRow label="Timeline view" hint="Show waveform in AI Agent">
        <Switch checked={waveform} onCheckedChange={setWaveform} />
      </SettingRow>
      <SettingRow label="Default project name">
        <div className="w-[260px]">
          <Input value={defaultName} onChange={(e) => setDefaultName(e.target.value)} />
        </div>
      </SettingRow>
    </div>
  );
}

function AspectRatioPresetButton({
  id,
  w,
  h,
  active,
  onSelect,
}: {
  id: string;
  w: number;
  h: number;
  active: boolean;
  onSelect: () => void;
}) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onSelect}
      className={cn(
        "h-auto flex-col gap-1.5 rounded-lg border p-3 font-normal",
        active
          ? "border-primary bg-accent text-accent-foreground"
          : "bg-card text-muted-foreground border-border hover:bg-muted",
      )}
    >
      <div
        className="rounded-sm"
        style={{
          width: w,
          height: h,
          background: active ? "var(--primary)" : "var(--muted-foreground)",
        }}
      />
      <span className="font-mono text-xs">{id}</span>
    </Button>
  );
}

function VideoDefaults() {
  const [aspect, setAspect] = useState("16:9");
  const [style, setStyle] = useState("Cinematic");
  const [maxDur, setMaxDur] = useState(10);
  const [trans, setTrans] = useState("Cut");
  const [lipsync, setLipsync] = useState("Seedance 2.0");
  const [cinematic, setCinematic] = useState("Kling 2.0");

  return (
    <div className="flex flex-col">
      <SettingRow label="Aspect ratio" stack>
        <div className="flex gap-2">
          <AspectRatioPresetButton
            id="16:9"
            w={42}
            h={24}
            active={aspect === "16:9"}
            onSelect={() => setAspect("16:9")}
          />
          <AspectRatioPresetButton
            id="9:16"
            w={24}
            h={42}
            active={aspect === "9:16"}
            onSelect={() => setAspect("9:16")}
          />
          <AspectRatioPresetButton
            id="1:1"
            w={32}
            h={32}
            active={aspect === "1:1"}
            onSelect={() => setAspect("1:1")}
          />
        </div>
      </SettingRow>
      <SettingRow label="Visual style">
        <div className="w-[220px]">
          <FormSelect
            value={style}
            onChange={setStyle}
            options={[
              "Cinematic",
              "Anime",
              "3D Render",
              "Vintage",
              "Neon",
              "Minimalist",
            ]}
          />
        </div>
      </SettingRow>
      <SettingRow label="Max scene duration">
        <ToggleGroup
          multiple={false}
          value={[String(maxDur)]}
          onValueChange={(v) => v[0] && setMaxDur(Number(v[0]))}
          variant="outline"
          size="sm"
        >
          {[8, 10, 15].map((n) => (
            <ToggleGroupItem key={n} value={String(n)} className="text-xs">
              {n}s
            </ToggleGroupItem>
          ))}
        </ToggleGroup>
      </SettingRow>
      <SettingRow label="Default transition">
        <div className="w-[220px]">
          <FormSelect
            value={trans}
            onChange={setTrans}
            options={["Cut", "Fade", "Dissolve", "Zoom"]}
          />
        </div>
      </SettingRow>
      <SettingRow label="Default lipsync model">
        <div className="w-[260px]">
          <FormSelect
            value={lipsync}
            onChange={setLipsync}
            options={["Seedance 2.0", "Kling Lip-sync", "Hedra Character-2"]}
          />
        </div>
      </SettingRow>
      <SettingRow label="Default cinematic model">
        <div className="w-[260px]">
          <FormSelect
            value={cinematic}
            onChange={setCinematic}
            options={["Kling 2.0", "Runway Gen-4", "Pika 2.2"]}
          />
        </div>
      </SettingRow>
    </div>
  );
}

function ModelsSection() {
  const [selected, setSelected] = useState<(typeof PLANNING_MODELS)[number]["id"]>(
    "claude",
  );
  const [testing, setTesting] = useState<Record<string, "loading" | "ok" | undefined>>(
    {},
  );
  const onTest = (vendor: string) => {
    setTesting((t) => ({ ...t, [vendor]: "loading" }));
    setTimeout(() => setTesting((t) => ({ ...t, [vendor]: "ok" })), 1500);
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="grid gap-2.5 sm:grid-cols-2">
        {PLANNING_MODELS.map((m) => (
          <Button
            key={m.id}
            type="button"
            variant="outline"
            onClick={() => setSelected(m.id)}
            className={cn(
              "h-auto flex flex-col items-stretch gap-1 rounded-lg border p-3 text-left font-normal",
              selected === m.id
                ? "border-primary bg-accent"
                : "bg-card border-border hover:bg-muted/50",
            )}
          >
            <div className="flex items-center justify-between gap-2">
              <span className="flex items-center gap-1.5 text-sm font-semibold">
                <Brain
                  className={cn(
                    "size-3.5",
                    selected === m.id
                      ? "text-primary"
                      : "text-muted-foreground",
                  )}
                />
                {m.name}
              </span>
              {selected === m.id && (
                <Badge className="text-[10px]">Active</Badge>
              )}
            </div>
            <span className="text-muted-foreground text-xs">
              {m.vendor} · {m.cost}
            </span>
            <span className="text-muted-foreground text-xs">{m.strength}</span>
          </Button>
        ))}
      </div>
      <Separator />
      <div className="flex flex-col gap-3">
        <TypographyLarge className="text-xs">API keys</TypographyLarge>
        {(
          [
            ["Google", "AIzaSy••••••••••••••••••••••••••"],
            ["Anthropic", "sk-ant-••••••••••••••••••••••••"],
            ["OpenAI", "sk-••••••••••••••••••••••••••••••••"],
          ] as const
        ).map(([vendor, sample]) => (
          <ApiKeyRow
            key={vendor}
            vendor={vendor}
            sample={sample}
            state={testing[vendor]}
            onTest={() => onTest(vendor)}
          />
        ))}
      </div>
    </div>
  );
}

function ApiKeyRow({
  vendor,
  sample,
  state,
  onTest,
}: {
  vendor: string;
  sample: string;
  state?: "loading" | "ok";
  onTest: () => void;
}) {
  const [show, setShow] = useState(false);
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="text-muted-foreground w-20 shrink-0 text-xs font-medium">
        {vendor}
      </span>
      <div className="relative min-w-0 flex-1">
        <Input
          type={show ? "text" : "password"}
          readOnly
          value={sample}
          className="pr-14 font-mono text-xs"
        />
        <Button
          type="button"
          variant="ghost"
          size="sm"
          className="absolute top-1.5 right-2 h-auto px-1.5 py-0 text-[11px] font-normal"
          onClick={() => setShow((s) => !s)}
        >
          {show ? "Hide" : "Show"}
        </Button>
      </div>
      <Button
        variant={state === "ok" ? "outline" : "secondary"}
        size="sm"
        onClick={onTest}
        disabled={state === "loading"}
        className="min-w-[110px]"
      >
        {state === "loading" && (
          <>
            <span className="pulse-dot" /> Testing…
          </>
        )}
        {state === "ok" && (
          <span className="text-[var(--ok)]">
            <Check className="size-3" /> Connected
          </span>
        )}
        {!state && "Test"}
      </Button>
    </div>
  );
}

function CreditsSection() {
  const [autoTopUp, setAutoTopUp] = useState(false);
  const [lowAlert, setLowAlert] = useState(true);
  const [threshold, setThreshold] = useState(500);
  return (
    <div className="flex flex-col gap-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <div className="flex items-center gap-2">
            <TypographyLarge className="text-sm">Pro Plan</TypographyLarge>
            <Badge className="text-[10px]">Current</Badge>
          </div>
          <TypographySmall className="mt-0.5">
            5,000 tokens per month · $29 / mo
          </TypographySmall>
        </div>
        <Button size="sm">
          <Sparkles className="size-3" /> Upgrade
        </Button>
      </div>
      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-muted-foreground">Usage this month</span>
          <span className="font-mono">
            <span className="text-primary">3,760</span>
            <span className="text-muted-foreground"> / 5,000 token</span>
          </span>
        </div>
        <Progress value={Math.round((3760 / 5000) * 100)}>
          <ProgressTrack className="h-2.5">
            <ProgressIndicator />
          </ProgressTrack>
        </Progress>
      </div>
      <SettingRow
        label="Auto top-up"
        hint="Buy 1,000 tokens when balance drops below threshold."
      >
        <Switch checked={autoTopUp} onCheckedChange={setAutoTopUp} />
      </SettingRow>
      <SettingRow
        label="Low token alert"
        hint="Email when balance falls below the threshold."
      >
        <Switch checked={lowAlert} onCheckedChange={setLowAlert} />
      </SettingRow>
      <SettingRow label="Alert threshold">
        <div className="flex w-[140px] items-center gap-1.5">
          <Input
            type="number"
            value={threshold}
            onChange={(e) => setThreshold(+e.target.value)}
            className="font-mono"
          />
          <span className="text-muted-foreground text-xs">token</span>
        </div>
      </SettingRow>
      <div>
        <TypographyLarge className="mb-2 text-xs">Billing history</TypographyLarge>
        <div className="border-border overflow-hidden rounded-lg border">
          {(
            [
              ["Apr 12, 2026", "Pro Plan · monthly", "$29.00", "Paid"],
              ["Mar 12, 2026", "Pro Plan · monthly", "$29.00", "Paid"],
              ["Feb 12, 2026", "Pro Plan · monthly", "$29.00", "Paid"],
            ] as const
          ).map(([date, desc, amt, status], i, arr) => (
            <div
              key={date}
              className={cn(
                "flex flex-wrap items-center gap-3 px-3.5 py-2.5 text-xs",
                i < arr.length - 1 && "border-b border-border",
              )}
            >
              <span className="text-muted-foreground w-28 shrink-0 font-mono text-[11px]">
                {date}
              </span>
              <span className="min-w-0 flex-1">{desc}</span>
              <span className="font-mono">{amt}</span>
              <Badge
                variant="outline"
                className="border-transparent bg-[var(--ok-soft)] text-[var(--ok)] text-[10px]"
              >
                {status}
              </Badge>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const NOTIFICATION_ITEMS = [
  { id: "gen", label: "Scene generation complete", hint: "When a scene finishes generating.", default: true },
  { id: "export", label: "Video export ready", hint: "When a final video is ready to download.", default: true },
  { id: "usage", label: "Weekly usage report", hint: "Summary email every Monday.", default: false },
  { id: "lowCr", label: "Low token warning", hint: "Below your threshold.", default: true },
  { id: "feats", label: "New features", hint: "Occasional product announcements.", default: false },
  { id: "shared", label: "Project shared", hint: "Someone shared a project with you.", default: true },
] as const;

function NotificationsSection() {
  const [state, setState] = useState(() =>
    Object.fromEntries(NOTIFICATION_ITEMS.map((i) => [i.id, i.default])),
  );
  return (
    <div className="flex flex-col">
      {NOTIFICATION_ITEMS.map((it, i) => (
        <div
          key={it.id}
          className={cn(
            "flex items-center gap-3 py-3",
            i < NOTIFICATION_ITEMS.length - 1 && "border-b border-border",
          )}
        >
          <div className="min-w-0 flex-1">
            <TypographyLarge className="text-sm font-medium">{it.label}</TypographyLarge>
            <TypographySmall>{it.hint}</TypographySmall>
          </div>
          <Switch
            checked={state[it.id]}
            onCheckedChange={(v) =>
              setState((s) => ({ ...s, [it.id]: v }))
            }
          />
        </div>
      ))}
    </div>
  );
}

function AccountSection() {
  const [name, setName] = useState("Arya Pratama");
  const [email, setEmail] = useState("arya.pratama@example.com");
  const [saved, setSaved] = useState<false | "saving" | "done">(false);
  const onSave = () => {
    setSaved("saving");
    setTimeout(() => setSaved("done"), 800);
    setTimeout(() => setSaved(false), 2500);
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3.5">
        <div className="flex size-14 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#e7c89c] to-[#b07a4a] text-xl font-semibold text-white">
          AP
        </div>
        <div className="flex min-w-0 flex-col">
          <TypographyLarge className="text-sm">{name}</TypographyLarge>
          <TypographySmall className="text-xs text-muted-foreground">{email}</TypographySmall>
          <Button variant="ghost" size="sm" className="mt-1 h-auto self-start px-0 text-xs">
            Change avatar
          </Button>
        </div>
      </div>
      <SettingRow label="Display name">
        <div className="w-[280px]">
          <Input value={name} onChange={(e) => setName(e.target.value)} />
        </div>
      </SettingRow>
      <SettingRow label="Email">
        <div className="w-[280px]">
          <Input value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
      </SettingRow>
      <div className="flex flex-wrap gap-2 pt-1">
        <Button variant="outline" size="sm">
          Change password
        </Button>
        <Button size="sm" onClick={onSave} disabled={saved === "saving"}>
          {saved === "saving" && (
            <>
              <span className="pulse-dot" /> Saving…
            </>
          )}
          {saved === "done" && (
            <>
              <Check className="size-3" /> Saved
            </>
          )}
          {!saved && "Save changes"}
        </Button>
      </div>
    </div>
  );
}

function ApiSection() {
  const [show, setShow] = useState(false);
  const [copied, setCopied] = useState(false);
  const key = "mg_live_sk_4a8b2c1f9e7d3a5b6c8e0f1a2b3c4d5e";
  const onCopy = () => {
    void navigator.clipboard?.writeText(key);
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <div className="flex flex-col gap-3">
      <SettingRow label="API key" stack>
        <div className="flex flex-wrap items-center gap-2">
          <Input
            type={show ? "text" : "password"}
            readOnly
            value={key}
            className="min-w-0 flex-1 font-mono text-xs"
          />
          <Button variant="outline" size="sm" onClick={() => setShow((s) => !s)}>
            {show ? "Hide" : "Show"}
          </Button>
          <Button variant="outline" size="sm" onClick={onCopy}>
            {copied ? (
              <>
                <Check className="size-3" /> Copied
              </>
            ) : (
              <>
                <Copy className="size-3" /> Copy
              </>
            )}
          </Button>
        </div>
      </SettingRow>
      <Separator />
      <div className="flex flex-wrap items-center justify-between gap-3 py-2">
        <div>
          <TypographyLarge className="text-sm">Regenerate key</TypographyLarge>
          <TypographySmall>
            Existing integrations will stop working immediately.
          </TypographySmall>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="border-[var(--warn)] text-[var(--warn)]"
        >
          <RefreshCw className="size-3" /> Regenerate
        </Button>
      </div>
      <TypographySmall className="flex items-center gap-2">
        <Link2 className="size-3 shrink-0" />
        Read the{" "}
        <a href="#" className="text-primary underline-offset-4 hover:underline">
          API documentation
        </a>{" "}
        to get started.
      </TypographySmall>
    </div>
  );
}

function DangerSection() {
  const [confirm, setConfirm] = useState<{
    label: string;
    hint: string;
    cta: string;
    safe?: boolean;
  } | null>(null);
  const items = [
    {
      id: "projects",
      label: "Delete all projects",
      hint: "Permanently delete 8 projects and all generated assets.",
      cta: "Delete projects",
    },
    {
      id: "export",
      label: "Export all data",
      hint: "Download a ZIP archive of every project and asset.",
      cta: "Request export",
      safe: true,
    },
    {
      id: "account",
      label: "Delete account",
      hint: "Permanently delete your account, projects and billing history.",
      cta: "Delete account",
    },
  ];
  return (
    <div className="flex flex-col">
      {items.map((it, i) => (
        <div
          key={it.id}
          className={cn(
            "flex flex-wrap items-center gap-3 py-3",
            i < items.length - 1 && "border-b border-border",
          )}
        >
          <div className="min-w-0 flex-1">
            <TypographyLarge className="text-sm font-medium">{it.label}</TypographyLarge>
            <TypographySmall>{it.hint}</TypographySmall>
          </div>
          <Button
            variant={it.safe ? "outline" : "destructive"}
            size="sm"
            onClick={() => setConfirm(it)}
          >
            {it.safe ? (
              <Upload className="size-3" />
            ) : (
              <Trash2 className="size-3" />
            )}
            {it.cta}
          </Button>
        </div>
      ))}
      <Dialog open={!!confirm} onOpenChange={(o) => !o && setConfirm(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Confirm: {confirm?.label}</DialogTitle>
            <DialogDescription>
              {confirm?.hint} This action cannot be undone.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirm(null)}>
              Cancel
            </Button>
            <Button
              variant={confirm?.safe ? "default" : "destructive"}
              onClick={() => setConfirm(null)}
            >
              {confirm?.cta}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export function SettingsView() {
  const { credits } = useApp();
  const [active, setActive] = useState<(typeof SETTINGS_SECTIONS)[number]["id"]>(
    "general",
  );
  const scrollRef = useRef<HTMLDivElement>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  const handleScroll = useCallback(() => {
    if (!scrollRef.current) return;
    const containerTop = scrollRef.current.getBoundingClientRect().top + 100;
    let current = active;
    for (const s of SETTINGS_SECTIONS) {
      const el = sectionRefs.current[s.id];
      if (el && el.getBoundingClientRect().top <= containerTop) current = s.id;
    }
    if (current !== active) setActive(current);
  }, [active]);

  const scrollTo = (id: (typeof SETTINGS_SECTIONS)[number]["id"]) => {
    setActive(id);
    const el = sectionRefs.current[id];
    if (el && scrollRef.current) {
      const top = el.offsetTop - 20;
      scrollRef.current.scrollTo({ top, behavior: "smooth" });
    }
  };

  return (
    <main className="flex min-h-0 min-w-0 flex-1 flex-col">
      <header className="bg-background sticky top-0 z-10 flex h-16 shrink-0 items-center gap-3 border-b border-border px-6 sm:px-8">
        <div className="flex flex-col gap-0.5 leading-tight">
          <TypographyEyebrow>Workspace</TypographyEyebrow>
          <TypographyH2 className="text-xl italic md:text-xl">Settings</TypographyH2>
        </div>
        <Badge variant="outline" className="ml-auto font-mono text-xs">
          <Coins className="text-primary size-3" /> {credits} token
        </Badge>
      </header>

      <div className="flex min-h-0 flex-1 overflow-hidden">
        <nav className="bg-background flex h-full min-h-0 w-[200px] shrink-0 flex-col border-r border-border">
          <ScrollArea className="min-h-0 flex-1">
            <div className="px-3 py-5">
              <TypographyEyebrow className="mb-1.5 px-2.5 font-semibold">
                Sections
              </TypographyEyebrow>
              {SETTINGS_SECTIONS.map((s) => {
                const Icon = s.Icon;
                const isActive = active === s.id;
                const isDanger = s.id === "danger";
                return (
                  <Button
                    key={s.id}
                    type="button"
                    variant="ghost"
                    onClick={() => scrollTo(s.id)}
                    className={cn(
                      "mb-0.5 h-auto w-full justify-start gap-2 border px-2.5 py-1.5 text-left text-sm font-normal",
                      isDanger && "text-destructive hover:text-destructive",
                      isActive
                        ? "border-border bg-muted font-medium text-foreground hover:bg-muted"
                        : "text-muted-foreground hover:bg-muted border-transparent",
                    )}
                  >
                    <Icon className="size-3.5" strokeWidth={1.6} />
                    {s.label}
                  </Button>
                );
              })}
            </div>
          </ScrollArea>
        </nav>
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="flex-1 overflow-y-auto px-6 py-7 sm:px-8"
        >
          <div className="mx-auto flex max-w-[760px] flex-col gap-9 pb-40">
            <Section
              innerRef={(el) => void (sectionRefs.current.general = el)}
              id="general"
              title="General"
              subtitle="Workspace preferences applied across all projects."
            >
              <GeneralSettings />
            </Section>
            <Section
              innerRef={(el) => void (sectionRefs.current.video = el)}
              id="video"
              title="Video Defaults"
              subtitle="Used when starting a new project — override per-project from the AI Agent panel."
            >
              <VideoDefaults />
            </Section>
            <Section
              innerRef={(el) => void (sectionRefs.current.models = el)}
              id="models"
              title="AI Models"
              subtitle="Planning model used for storyboard generation."
            >
              <ModelsSection />
            </Section>
            <Section
              innerRef={(el) => void (sectionRefs.current.credits = el)}
              id="credits"
              title="Tokens & Billing"
              subtitle="Manage your plan and usage."
            >
              <CreditsSection />
            </Section>
            <Section
              innerRef={(el) => void (sectionRefs.current.notifications = el)}
              id="notifications"
              title="Notifications"
              subtitle="Choose what to be notified about."
            >
              <NotificationsSection />
            </Section>
            <Section
              innerRef={(el) => void (sectionRefs.current.account = el)}
              id="account"
              title="Account"
              subtitle="Your identity inside Sorarupa."
            >
              <AccountSection />
            </Section>
            <Section
              innerRef={(el) => void (sectionRefs.current.api = el)}
              id="api"
              title="API Access"
              subtitle="Use Sorarupa programmatically."
            >
              <ApiSection />
            </Section>
            <Section
              innerRef={(el) => void (sectionRefs.current.danger = el)}
              id="danger"
              title="Danger Zone"
              subtitle="Irreversible actions — be sure before continuing."
              danger
            >
              <DangerSection />
            </Section>
          </div>
        </div>
      </div>
    </main>
  );
}
