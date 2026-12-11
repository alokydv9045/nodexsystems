"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ExternalLink } from "lucide-react";
import { projectsData } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { useQuoteModal } from "@/components/providers/QuoteModalProvider";
import { Reveal } from "@/components/ui/Reveal";
import { pageAsset } from "@/lib/assets";

const projectCovers: Record<string, string> = {
  "shivani-clinic-portal": pageAsset("industry", "healthcare", "card"),
  "qr-verification-suite": pageAsset("solution", "qr-verification", "card"),
  "gd-goenka-kiosk": pageAsset("solution", "admission-kiosk", "card"),
};

export function LatestProjectsSection() {
  const { openQuoteModal } = useQuoteModal();
  const featured = projectsData.filter((p) => p.featured);

  return (
    <section className="bg-[#222222] py-16 text-white lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          light
          title="Our Latest Projects"
          subtitle="Production websites, clinic booking portals, admission kiosks, and QR verification suites built by NodeX Systems."
          actionLabel="Talk to an Expert"
          onActionClick={() => openQuoteModal("Similar Project Inquiry", "latest-projects")}
        />

        <div className="mt-10 grid gap-7 md:grid-cols-3">
          {featured.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.06}>
              <div className="group flex h-full flex-col justify-between overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10 transition hover:-translate-y-1 hover:bg-white/10">
                <div>
                  <div className="relative h-40 overflow-hidden bg-zinc-900">
                    <Image
                      src={projectCovers[project.slug] || pageAsset("resources", "portfolio", "card")}
                      alt={project.title}
                      width={420}
                      height={220}
                      className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[#FAD200]/15 px-3 py-1 text-[11px] font-bold text-[#FAD200]">
                        {project.category}
                      </span>
                      <span className="text-[11px] font-medium text-emerald-400">
                        {project.status}
                      </span>
                    </div>

                    <h3 className="mt-4 text-lg font-bold text-white group-hover:text-[#FAD200]">
                      {project.title}
                    </h3>
                    <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-zinc-300">
                      {project.excerpt}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-md bg-white/10 px-2.5 py-1 text-[11px] font-medium text-zinc-200"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-white/10 px-6 py-4">
                  <Link
                    href="/portfolio"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-white hover:text-[#FAD200]"
                  >
                    View Project Details <ExternalLink className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <div className="mt-10 text-center">
          <Link
            href="/portfolio"
            className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-white/5 px-6 py-3 text-sm font-bold text-white transition hover:bg-white hover:text-[#222222]"
          >
            View All Projects
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
