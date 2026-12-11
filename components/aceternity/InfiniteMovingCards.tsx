"use client";

import type { ReactNode } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface InfiniteMovingCardsProps {
  items: ReactNode[];
  direction?: "left" | "right";
  durationSeconds?: number;
  className?: string;
}

export function InfiniteMovingCards({
  items,
  direction = "left",
  durationSeconds = 28,
  className,
}: InfiniteMovingCardsProps) {
  const reduced = useReducedMotion();

  if (reduced) {
    return (
      <div className={cn("flex flex-wrap justify-center gap-3", className)}>
        {items.map((item, idx) => (
          <div key={idx}>{item}</div>
        ))}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "group relative flex overflow-hidden [mask-image:linear-gradient(to_right,transparent,white_10%,white_90%,transparent)]",
        className
      )}
    >
      <motion.div
        className="flex shrink-0 gap-3.5 py-2 pr-3.5"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          duration: durationSeconds,
          repeat: Infinity,
          ease: "linear",
        }}
      >
        {items.map((item, idx) => (
          <div key={`a-${idx}`} className="shrink-0">
            {item}
          </div>
        ))}
        {items.map((item, idx) => (
          <div key={`b-${idx}`} className="shrink-0" aria-hidden="true">
            {item}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
