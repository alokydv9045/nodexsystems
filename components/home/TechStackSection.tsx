"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { techStackItems } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useQuoteModal } from "@/components/providers/QuoteModalProvider";
import { Reveal } from "@/components/ui/Reveal";
import { InfiniteMovingCards } from "@/components/aceternity/InfiniteMovingCards";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

function TechTile({ tech }: { tech: (typeof techStackItems)[number] }) {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <div className="group flex w-32 flex-col items-center justify-center rounded-2xl border border-zinc-100 bg-zinc-50/80 p-4 text-center transition duration-200 hover:-translate-y-1 hover:border-zinc-200 hover:bg-white hover:shadow-md">
          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white p-2 shadow-sm ring-1 ring-zinc-100 transition-transform group-hover:scale-110">
            <Image
              src={tech.logo}
              alt={tech.name}
              width={36}
              height={36}
              className="h-8 w-8 object-contain"
            />
          </div>
          <span className="mt-2.5 text-xs font-bold text-[#222222]">
            {tech.name}
          </span>
          <span className="text-[10px] font-medium text-[#6B7280]">
            {tech.category}
          </span>
        </div>
      </TooltipTrigger>
      <TooltipContent>{tech.name} · {tech.category}</TooltipContent>
    </Tooltip>
  );
}

export function TechStackSection() {
  const { openQuoteModal } = useQuoteModal();
  const rowA = techStackItems.slice(0, 8);
  const rowB = techStackItems.slice(8);

  return (
    <section className="bg-zinc-50/70 py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-5">
          <SectionHeading
            title="Tech Stacks for Development"
            subtitle="Our engineers build with proven, modern frameworks so your software stays fast, secure, and maintainable for years."
          />

          <button
            type="button"
            onClick={() => openQuoteModal("Architecture Consultation", "tech-stack")}
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#222222] px-6 py-3 text-sm font-bold text-white shadow-md ring-4 ring-white transition hover:bg-[#E03A2F]"
          >
            Talk to an Expert
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>

        <Reveal className="min-w-0 lg:col-span-7">
          <TooltipProvider delayDuration={150}>
            <div className="space-y-4 overflow-hidden rounded-[32px] bg-white p-5 shadow-[0_14px_40px_rgba(0,0,0,0.06)] ring-1 ring-zinc-100 sm:p-7">
              <InfiniteMovingCards
                direction="left"
                durationSeconds={26}
                items={rowA.map((tech) => (
                  <TechTile key={tech.name} tech={tech} />
                ))}
              />
              <InfiniteMovingCards
                direction="right"
                durationSeconds={28}
                items={rowB.map((tech) => (
                  <TechTile key={tech.name} tech={tech} />
                ))}
              />
            </div>
          </TooltipProvider>
        </Reveal>
      </div>
    </section>
  );
}
