"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface SpotlightProps {
  className?: string;
  color?: string;
}

export function Spotlight({
  className,
  color = "rgba(224, 58, 47, 0.22)",
}: SpotlightProps) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      aria-hidden="true"
      initial={reduced ? undefined : { opacity: 0, scale: 0.9 }}
      animate={reduced ? undefined : { opacity: 1, scale: 1 }}
      transition={{ duration: 0.9, ease: "easeOut" }}
      style={{
        background: `radial-gradient(circle at center, ${color} 0%, transparent 68%)`,
      }}
      className={cn(
        "pointer-events-none absolute -top-24 left-1/2 h-[420px] w-[620px] -translate-x-1/2 rounded-full blur-2xl",
        className
      )}
    />
  );
}
