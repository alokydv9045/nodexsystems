"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { industriesData } from "@/data/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useQuoteModal } from "@/components/providers/QuoteModalProvider";
import { PackIcon } from "@/components/ui/PackIcon";
import {
  industryIconMap,
  industryPageKeyMap,
  pageAsset,
} from "@/lib/assets";
import { cn } from "@/lib/utils";

export function IndustriesSection() {
  const [activeSlug, setActiveSlug] = useState(industriesData[0].slug);
  const { openQuoteModal } = useQuoteModal();

  const active =
    industriesData.find((i) => i.slug === activeSlug) || industriesData[0];

  return (
    <section
      id="industries"
      className="bg-zinc-50/70 py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Custom Solutions That Transform Every Industry"
          subtitle="Select an industry below to explore the workflows, portals, and mobile apps we engineer for your sector."
        />

        {/* 12 Pill Tabs */}
        <div
          role="tablist"
          aria-label="Industries we serve"
          className="mt-8 flex gap-2.5 overflow-x-auto pb-2 sm:flex-wrap sm:overflow-visible sm:pb-0"
        >
          {industriesData.map((ind) => {
            const isSelected = ind.slug === active.slug;
            return (
              <button
                key={ind.slug}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => setActiveSlug(ind.slug)}
                className={cn(
                  "relative shrink-0 rounded-full px-4 py-2 text-xs font-semibold transition sm:text-sm",
                  isSelected
                    ? "text-white"
                    : "bg-white text-[#6B7280] ring-1 ring-zinc-200 hover:text-[#222222]"
                )}
              >
                {isSelected && (
                  <motion.span
                    layoutId="industry-pill-active"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-[#222222] shadow-md"
                  />
                )}
                <span className="relative z-10">{ind.name}</span>
              </button>
            );
          })}
        </div>

        {/* Dark Panel */}
        <div className="mt-8 overflow-hidden rounded-[28px] bg-[#222222] p-6 text-white shadow-2xl sm:p-10 lg:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.slug}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.22 }}
              className="relative z-10 grid items-center gap-10 lg:grid-cols-12"
            >
              {/* Left Phone Mockup + Pack Industry Card + Icon Badge */}
              <div className="flex justify-center lg:col-span-5">
                <div className="relative w-full max-w-[300px]">
                  <div className="rounded-[34px] border-4 border-zinc-700 bg-gradient-to-b from-zinc-800 to-zinc-900 p-4 shadow-2xl">
                    <div className="mx-auto mb-3 h-1.5 w-14 rounded-full bg-zinc-700" />
                    <div className="mb-3 overflow-hidden rounded-2xl bg-zinc-950">
                      <Image
                        src={pageAsset(
                          "industry",
                          industryPageKeyMap[active.slug] || "education",
                          "card"
                        )}
                        alt={active.name}
                        width={260}
                        height={140}
                        className="h-28 w-full object-cover"
                      />
                    </div>
                    <span className="inline-block rounded-full bg-[#FAD200] px-2.5 py-0.5 text-[10px] font-bold uppercase text-[#222222]">
                      {active.mockupTag}
                    </span>
                    <h4 className="mt-2.5 text-base font-bold text-white">
                      {active.mockupTitle}
                    </h4>
                    <p className="mt-0.5 text-xs text-zinc-400">{active.name}</p>

                    <div className="mt-4 rounded-2xl bg-white/10 p-3.5">
                      <p className="text-[11px] uppercase tracking-wider text-zinc-400">
                        Key Outcome
                      </p>
                      <p className="mt-1 text-xl font-extrabold text-[#FAD200]">
                        {active.mockupMetric}
                      </p>
                    </div>
                  </div>

                  {/* Overlapping Pack Icon Badge */}
                  <div className="absolute -bottom-3 right-0 flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white p-2 shadow-xl ring-4 ring-[#222222] sm:-bottom-4 sm:-right-4 sm:h-16 sm:w-16">
                    <PackIcon
                      name={industryIconMap[active.slug] || "globe"}
                      size={48}
                      variant="tile"
                      className="rounded-xl"
                    />
                  </div>
                </div>
              </div>

              {/* Right Use-Cases (8 bullets in 2 columns) */}
              <div className="lg:col-span-7">
                <span className="text-xs font-bold uppercase tracking-widest text-[#FAD200]">
                  {active.name}
                </span>
                <h3 className="mt-2 text-2xl font-bold text-white sm:text-3xl">
                  {active.headline}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                  {active.description}
                </p>

                <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                  {active.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-zinc-100"
                    >
                      <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#FAD200]" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={() =>
                      openQuoteModal(active.name, `industry-${active.slug}`)
                    }
                    className="inline-flex items-center gap-2 rounded-xl bg-[#E03A2F] px-6 py-3 text-sm font-bold text-white shadow-lg transition hover:bg-[#c83026]"
                  >
                    Turn Your Vision Into Reality
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <Link
                    href={`/industries/${active.slug}`}
                    className="text-sm font-semibold text-zinc-300 underline-offset-4 hover:text-white hover:underline"
                  >
                    Explore {active.shortLabel} Solutions →
                  </Link>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
