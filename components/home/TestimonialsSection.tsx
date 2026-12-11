"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Quote } from "lucide-react";
import { testimonialsData } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { avatarAsset, homeSectionAsset } from "@/lib/assets";
import { cn } from "@/lib/utils";

export function TestimonialsSection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % testimonialsData.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [paused]);

  const active = testimonialsData[activeIndex];

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="bg-zinc-50/70 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="What Our Clients Have To Share"
          subtitle="Direct feedback from founders, doctors, campus leaders, and operations teams we partner with."
        />

        <div className="mt-10 grid items-center gap-10 lg:grid-cols-12">
          {/* Interactive Dotted World Map with 6 Avatar Pins */}
          <div className="relative min-w-0 overflow-hidden rounded-[28px] bg-white p-4 shadow-sm ring-1 ring-zinc-200/80 sm:p-6 lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-zinc-50">
              <Image
                src={homeSectionAsset("world_dot_map", "ocean")}
                alt="Global client locations map"
                fill
                className="object-contain opacity-85"
              />

              {/* Clickable Pin Avatars */}
              {testimonialsData.map((t, idx) => {
                const isSelected = idx === activeIndex;
                return (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`Read testimonial from ${t.name} (${t.location})`}
                    style={{
                      left: `${t.mapCoords.x}%`,
                      top: `${t.mapCoords.y}%`,
                    }}
                    className={cn(
                      "absolute -translate-x-1/2 -translate-y-1/2 h-7 w-7 overflow-hidden rounded-full bg-white shadow-lg ring-2 transition-all sm:h-9 sm:w-9 sm:ring-4 md:h-10 md:w-10",
                      isSelected
                        ? "z-20 scale-125 ring-[#E03A2F]"
                        : "z-10 opacity-90 ring-white hover:scale-110 hover:opacity-100"
                    )}
                  >
                    <Image
                      src={avatarAsset(idx)}
                      alt={t.name}
                      width={40}
                      height={40}
                      className="h-full w-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-center text-[11px] font-medium text-[#6B7280]">
              Click any pin to switch client story · Auto-rotates every 6s
            </p>
          </div>

          {/* Active Testimonial Card */}
          <div className="min-w-0 lg:col-span-6">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="rounded-[28px] bg-white p-8 shadow-[0_14px_45px_rgba(0,0,0,0.07)] ring-1 ring-zinc-100"
              >
                <div className="flex items-center justify-between">
                  <div className="h-14 w-14 overflow-hidden rounded-2xl bg-zinc-100 shadow-md ring-2 ring-zinc-100">
                    <Image
                      src={avatarAsset(activeIndex)}
                      alt={active.name}
                      width={56}
                      height={56}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <Quote className="h-9 w-9 text-zinc-200" />
                </div>

                <p className="mt-6 text-base leading-relaxed text-[#222222] sm:text-lg">
                  &ldquo;{active.quote}&rdquo;
                </p>

                <div className="mt-6 border-t border-zinc-100 pt-5">
                  <p className="text-base font-bold text-[#222222]">
                    {active.name}
                  </p>
                  <p className="text-xs font-medium text-[#6B7280]">
                    {active.role} · {active.company} ({active.location})
                  </p>
                </div>

                {/* Progress dots */}
                <div className="mt-6 flex items-center gap-2">
                  {testimonialsData.map((t, idx) => (
                    <button
                      key={t.id}
                      type="button"
                      aria-label={`Select testimonial ${idx + 1}`}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "h-2 rounded-full transition-all",
                        idx === activeIndex
                          ? "w-7 bg-[#E03A2F]"
                          : "w-2 bg-zinc-200 hover:bg-zinc-300"
                      )}
                    />
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
}
