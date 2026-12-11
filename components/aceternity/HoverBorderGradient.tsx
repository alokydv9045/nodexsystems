"use client";

import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function HoverBorderGradient({
  children,
  className,
  containerClassName,
}: {
  children: ReactNode;
  className?: string;
  containerClassName?: string;
}) {
  return (
    <span
      className={cn(
        "group relative inline-flex rounded-xl p-[1.5px] bg-gradient-to-r from-[#E03A2F] via-[#FAD200] to-[#0099D6] transition-shadow hover:shadow-[0_10px_28px_rgba(224,58,47,0.28)]",
        containerClassName
      )}
    >
      <span
        className={cn(
          "inline-flex items-center gap-2 rounded-[10.5px] bg-[#222222] px-5 py-2.5 text-sm font-bold text-white transition group-hover:bg-[#191919]",
          className
        )}
      >
        {children}
      </span>
    </span>
  );
}
