"use client";

import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { cn } from "@/lib/utils";

type Opt<T> = T | { value: T; label: string };

export function FormSelect<T extends string | number>({
  value,
  onChange,
  options,
  className,
}: {
  value: T;
  onChange: (v: T) => void;
  options: Opt<T>[];
  className?: string;
}) {
  const normalized = options.map((o) =>
    typeof o === "object" && o !== null && "value" in o
      ? o
      : { value: o as T, label: String(o) },
  );

  return (
    <Select
      value={String(value)}
      onValueChange={(v) => {
        const hit = normalized.find((x) => String(x.value) === v);
        if (!hit) return;
        const raw = hit.value;
        if (typeof value === "number") onChange(Number(raw) as T);
        else onChange(raw as T);
      }}
    >
      <SelectTrigger className={cn("w-full", className)} size="sm">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {normalized.map((o) => (
          <SelectItem key={String(o.value)} value={String(o.value)}>
            {o.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
