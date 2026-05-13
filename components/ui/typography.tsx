import * as React from "react";

import { cn } from "@/lib/utils";

/** Page-level hero / marketing headline */
function TypographyDisplay({
  className,
  ...props
}: React.ComponentProps<"h1">) {
  return (
    <h1
      className={cn(
        "text-foreground scroll-m-20 font-sans text-4xl font-semibold tracking-tight md:text-5xl",
        className,
      )}
      {...props}
    />
  );
}

function TypographyH2({
  className,
  ...props
}: React.ComponentProps<"h2">) {
  return (
    <h2
      className={cn(
        "text-foreground scroll-m-20 font-sans text-2xl font-semibold tracking-tight md:text-3xl",
        className,
      )}
      {...props}
    />
  );
}

function TypographyH3({
  className,
  ...props
}: React.ComponentProps<"h3">) {
  return (
    <h3
      className={cn(
        "text-foreground scroll-m-20 text-base font-semibold tracking-tight md:text-[15px]",
        className,
      )}
      {...props}
    />
  );
}

function TypographyH4({
  className,
  ...props
}: React.ComponentProps<"h4">) {
  return (
    <h4
      className={cn(
        "text-foreground scroll-m-20 text-sm font-semibold tracking-tight",
        className,
      )}
      {...props}
    />
  );
}

function TypographyP({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("text-foreground text-sm leading-relaxed", className)}
      {...props}
    />
  );
}

function TypographyLead({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-muted-foreground text-base leading-relaxed text-pretty xl:text-lg",
        className,
      )}
      {...props}
    />
  );
}

function TypographyMuted({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn("text-muted-foreground text-sm leading-relaxed", className)}
      {...props}
    />
  );
}

function TypographySmall({
  className,
  ...props
}: React.ComponentProps<"p">) {
  return (
    <p
      className={cn(
        "text-muted-foreground text-xs leading-normal",
        className,
      )}
      {...props}
    />
  );
}

/** Uppercase section / nav labels (mono) */
function TypographyEyebrow({
  className,
  ...props
}: React.ComponentProps<"span">) {
  return (
    <span
      className={cn(
        "text-muted-foreground font-mono text-[10.5px] font-medium tracking-wide uppercase",
        className,
      )}
      {...props}
    />
  );
}

function TypographyLarge({
  className,
  ...props
}: React.ComponentProps<"div">) {
  return (
    <div className={cn("text-foreground text-sm font-semibold", className)} {...props} />
  );
}

export {
  TypographyDisplay,
  TypographyEyebrow,
  TypographyH2,
  TypographyH3,
  TypographyH4,
  TypographyLarge,
  TypographyLead,
  TypographyMuted,
  TypographyP,
  TypographySmall,
};
