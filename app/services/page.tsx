import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { servicesData } from "@/data/services";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { PackIcon } from "@/components/ui/PackIcon";
import { serviceIconMap } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";
import { EstimateBannerSection } from "@/components/home/EstimateBannerSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Services — AI School ERP, Web, Mobile, AI & IT Consulting",
  description:
    "Explore NodeX Systems services: AI School ERP, Smart Test & Admission Systems, Startup MVPs, Next.js & MERN Stack, E-Commerce, AI Assistants, and IT Solution Consulting.",
  path: "/services",
  keywords: [
    "AI School ERP Development",
    "Next.js Development Services",
    "MERN Stack Agency",
    "IT Solution Consulting India",
    "AI Assistant Development",
  ],
});

export default function ServicesPage() {
  return (
    <>
      <section className="bg-zinc-50/70 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Engineering Services Built for Growth"
            subtitle="From high-speed Next.js web platforms to cross-platform mobile apps, AI workflows, and VPS infrastructure."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {servicesData.map((srv, idx) => {
              const color = (["yellow", "red", "blue"] as const)[idx % 3];
              return (
                <ColorCard
                  key={srv.slug}
                  color={color}
                  borderPosition="left"
                  className="flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[#E03A2F]">
                        {srv.category}
                      </span>
                      <PackIcon
                        name={serviceIconMap[srv.slug] || "code"}
                        size={36}
                        variant="tile"
                        className="rounded-lg"
                      />
                    </div>
                    <h2 className="mt-2 text-lg font-bold text-[#222222]">
                      {srv.title}
                    </h2>
                    <p className="mt-2 text-sm text-[#6B7280]">{srv.shortDesc}</p>
                  </div>
                  <Link
                    href={`/services/${srv.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#222222] hover:text-[#E03A2F]"
                  >
                    Explore Service <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </ColorCard>
              );
            })}
          </div>
        </div>
      </section>
      <EstimateBannerSection />
    </>
  );
}
