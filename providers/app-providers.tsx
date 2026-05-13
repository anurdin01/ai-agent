"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { hexToSoft, hexToSoftFg } from "@/lib/theme-hex";
import { cn } from "@/lib/utils";

export type AppThemeMode = "light" | "dark" | "moody";

export interface TweaksState {
  theme: AppThemeMode;
  accent: string;
}

interface AppContextValue {
  credits: number;
  setCredits: React.Dispatch<React.SetStateAction<number>>;
  tweaks: TweaksState;
  setTweak: <K extends keyof TweaksState>(key: K, value: TweaksState[K]) => void;
  tweakOpen: boolean;
  setTweakOpen: (open: boolean) => void;
}

const AppContext = createContext<AppContextValue | null>(null);

const TWEAKS_DEFAULT: TweaksState = {
  theme: "light",
  accent: "#d4541b",
};

const ACCENT_PRESETS = [
  "#d4541b",
  "#1e6f6a",
  "#5c3aa8",
  "#b1361a",
  "#0f172a",
];

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error("useApp must be used within AppProvider");
  return ctx;
}

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [credits, setCredits] = useState(600);
  const [tweaks, setTweaksState] = useState<TweaksState>(TWEAKS_DEFAULT);
  const [tweakOpen, setTweakOpen] = useState(false);

  const setTweak = useCallback(<K extends keyof TweaksState>(key: K, value: TweaksState[K]) => {
    setTweaksState((prev) => ({ ...prev, [key]: value }));
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    root.classList.remove("dark", "moody");
    if (tweaks.theme === "dark") root.classList.add("dark");
    if (tweaks.theme === "moody") root.classList.add("moody");
    root.style.setProperty("--primary", tweaks.accent);
    root.style.setProperty("--ring", tweaks.accent);
    root.style.setProperty("--sidebar-primary", tweaks.accent);
    root.style.setProperty("--accent", hexToSoft(tweaks.accent));
    root.style.setProperty("--accent-foreground", hexToSoftFg(tweaks.accent));
  }, [tweaks.theme, tweaks.accent]);

  useEffect(() => {
    const handler = (e: MessageEvent) => {
      if (e?.data?.type === "__activate_edit_mode") setTweakOpen(true);
      if (e?.data?.type === "__deactivate_edit_mode") setTweakOpen(false);
    };
    window.addEventListener("message", handler);
    window.parent.postMessage({ type: "__edit_mode_available" }, "*");
    return () => window.removeEventListener("message", handler);
  }, []);

  const value = useMemo(
    () =>
      ({
        credits,
        setCredits,
        tweaks,
        setTweak,
        tweakOpen,
        setTweakOpen,
      }) satisfies AppContextValue,
    [credits, tweaks, setTweak, tweakOpen],
  );

  return (
    <AppContext.Provider value={value}>
      {children}
      <Dialog open={tweakOpen} onOpenChange={setTweakOpen}>
        <DialogContent className="sm:max-w-[340px]">
          <DialogHeader>
            <DialogTitle>Tweaks</DialogTitle>
          </DialogHeader>
          <div className="flex flex-col gap-6">
            <div className="space-y-3">
              <Label className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
                Theme
              </Label>
              <RadioGroup
                value={tweaks.theme}
                onValueChange={(v) => setTweak("theme", v as AppThemeMode)}
                className="flex flex-col gap-2"
              >
                {(
                  [
                    ["light", "Light"],
                    ["dark", "Dark"],
                    ["moody", "Moody"],
                  ] as const
                ).map(([id, label]) => (
                  <div key={id} className="flex items-center space-x-2">
                    <RadioGroupItem value={id} id={`theme-${id}`} />
                    <Label htmlFor={`theme-${id}`} className="font-normal">
                      {label}
                    </Label>
                  </div>
                ))}
              </RadioGroup>
            </div>
            <div className="space-y-3">
              <Label className="text-muted-foreground text-xs font-medium uppercase tracking-wide">
                Accent color
              </Label>
              <div className="flex flex-wrap gap-2">
                {ACCENT_PRESETS.map((c) => (
                  <Button
                    key={c}
                    type="button"
                    title={c}
                    variant="outline"
                    size="icon"
                    className={cn(
                      "size-9 shrink-0 rounded-md border-2 p-0 shadow-sm transition-transform hover:scale-105",
                      tweaks.accent === c && "ring-2 ring-ring",
                    )}
                    style={{ backgroundColor: c }}
                    onClick={() => setTweak("accent", c)}
                  />
                ))}
              </div>
              <input
                type="color"
                aria-label="Custom accent"
                value={tweaks.accent}
                onChange={(e) => setTweak("accent", e.target.value)}
                className="h-9 w-full cursor-pointer rounded-md border border-input bg-background"
              />
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </AppContext.Provider>
  );
}
