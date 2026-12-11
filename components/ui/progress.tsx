"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

export function Progress({
  value = 0,
  className,
}: {
  value?: number;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  return (
    <div
      role="progressbar"
      aria-valuenow={clamped}
      aria-valuemin={0}
      aria-valuemax={100}
      className={cn("h-2.5 w-full overflow-hidden rounded-full bg-zinc-100", className)}
    >
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#E03A2F] via-[#FAD200] to-[#0099D6] transition-all duration-300"
        style={{ width: `${clamped}%` }}
      />
    </div>
  );
}
