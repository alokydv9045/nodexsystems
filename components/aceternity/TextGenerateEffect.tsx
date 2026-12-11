"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

interface TextGenerateEffectProps {
  words: string;
  className?: string;
}

export function TextGenerateEffect({ words, className }: TextGenerateEffectProps) {
  const reduced = useReducedMotion();
  const list = words.split(" ");

  if (reduced) {
    return <span className={className}>{words}</span>;
  }

  return (
    <span className={cn("inline", className)}>
      {list.map((word, idx) => (
        <motion.span
          key={`${word}-${idx}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{
            duration: 0.28,
            delay: idx * 0.04,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="inline-block mr-[0.26em]"
        >
          {word}
        </motion.span>
      ))}
    </span>
  );
}
