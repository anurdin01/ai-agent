"use client";

import Link from "next/link";
import type { ComponentProps } from "react";

import { Button } from "@/components/ui/button";

export type LinkButtonProps = Omit<ComponentProps<typeof Button>, "nativeButton"> & {
  href: string;
};

export function LinkButton({ href, ...props }: LinkButtonProps) {
  return (
    <Button nativeButton={false} render={<Link href={href} />} {...props} />
  );
}
