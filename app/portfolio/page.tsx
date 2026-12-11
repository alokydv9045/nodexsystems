"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { Search } from "lucide-react";
import { projectsData } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useQuoteModal } from "@/components/providers/QuoteModalProvider";
import { pageAsset } from "@/lib/assets";
import { cn } from "@/lib/utils";

const portfolioThumbs: Record<string, string> = {
  "shivani-clinic-portal": pageAsset("industry", "healthcare", "card"),
  "qr-verification-suite": pageAsset("solution", "qr-verification", "card"),
  "gd-goenka-kiosk": pageAsset("solution", "admission-kiosk", "card"),
  "floodlens-ai": pageAsset("industry", "energy", "card"),
  "ai-interview-assistant": pageAsset("solution", "ai-interview", "card"),
  "fintech-portfolio-dashboard": pageAsset("industry", "banking", "card"),
};

export default function PortfolioPage() {
  const { openQuoteModal } = useQuoteModal();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(projectsData.map((p) => p.category)))],
    []
  );

  const filtered = useMemo(() => {
    return projectsData.filter((p) => {
      const catMatch =
        selectedCategory === "All" || p.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const textMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.excerpt.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return catMatch && textMatch;
    });
  }, [selectedCategory, query]);

  return (
    <section className="bg-zinc-50/70 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Our Work Portfolio"
          subtitle="Production web apps, campus kiosks, healthcare booking portals, and AI tools delivered by NodeX Systems."
          actionLabel="Build Something Similar"
          onActionClick={() => openQuoteModal("Custom Project", "portfolio")}
        />

        {/* Filter Chips + Search */}
        <div className="mt-8 flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "rounded-full px-4 py-2 text-xs font-semibold transition",
                  selectedCategory === cat
                    ? "bg-[#222222] text-white"
                    : "bg-white text-[#6B7280] ring-1 ring-zinc-200 hover:text-[#222222]"
                )}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative w-full md:w-72">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-400" />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search projects or tech..."
              aria-label="Search portfolio projects"
              className="w-full rounded-xl border border-zinc-200 bg-white py-2.5 pl-10 pr-4 text-sm outline-none focus:border-[#E03A2F]"
            />
          </div>
        </div>

        {/* Project Cards */}
        {filtered.length === 0 ? (
          <div className="mt-10 rounded-2xl bg-white p-10 text-center ring-1 ring-zinc-200">
            <p className="text-sm font-semibold text-[#222222]">
              No matching projects found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="mt-3 text-xs font-bold text-[#E03A2F] hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <motion.div layout className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.22 }}
                  key={project.slug}
                  className="flex flex-col justify-between overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-zinc-200/70 transition hover:-translate-y-1 hover:shadow-lg"
                >
                <div>
                  <div className="h-40 overflow-hidden bg-zinc-100">
                    <Image
                      src={portfolioThumbs[project.slug] || pageAsset("resources", "portfolio", "card")}
                      alt={project.title}
                      width={420}
                      height={220}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between">
                      <span className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-bold text-[#222222]">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-semibold text-emerald-600">
                        {project.status}
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-[#222222]">
                      {project.title}
                    </h2>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                      {project.excerpt}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-1.5 border-t border-zinc-100 px-6 py-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-zinc-100 px-2.5 py-1 text-[11px] font-semibold text-[#222222]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  );
}
