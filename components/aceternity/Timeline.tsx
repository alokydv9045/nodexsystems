"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export interface TimelineEntry {
  step: number | string;
  title: string;
  description: string;
}

export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 80%", "end 50%"],
  });
  const heightTransform = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <div ref={containerRef} className="relative pl-8 sm:pl-10">
      {/* Static rail */}
      <div className="absolute bottom-2 left-3.5 top-2 w-0.5 bg-zinc-200 sm:left-4" />
      {/* Animated fill rail */}
      <motion.div
        style={{ height: heightTransform }}
        className="absolute left-3.5 top-2 w-0.5 origin-top bg-gradient-to-b from-[#E03A2F] via-[#FAD200] to-[#0099D6] sm:left-4"
      />

      <div className="space-y-6">
        {entries.map((item) => (
          <div
            key={String(item.step)}
            className="relative rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-200/70 transition hover:shadow-md"
          >
            <span className="absolute -left-8 top-5 flex h-7 w-7 items-center justify-center rounded-full bg-[#222222] text-xs font-extrabold text-[#FAD200] ring-4 ring-zinc-50 sm:-left-9">
              {item.step}
            </span>
            <h3 className="text-base font-bold text-[#222222]">{item.title}</h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
              {item.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
