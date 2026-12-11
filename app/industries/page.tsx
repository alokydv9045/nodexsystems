import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { industriesData } from "@/data/industries";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { industryPageKeyMap, pageAsset } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";
import { EstimateBannerSection } from "@/components/home/EstimateBannerSection";

export const metadata: Metadata = buildPageMetadata({
  title: "Industries We Serve — EdTech, Healthcare, FinTech & E-Commerce",
  description:
    "Custom AI-powered software solutions for Education, Healthcare, FinTech, E-Commerce, Real Estate, Travel, Logistics, and 12 key industries.",
  path: "/industries",
  keywords: [
    "EdTech Software Solutions",
    "Healthcare Portal Development",
    "E-Commerce Development",
    "FinTech Software Engineering",
  ],
});

export default function IndustriesPage() {
  return (
    <>
      <section className="bg-zinc-50/70 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Industries We Transform"
            subtitle="Domain-specific portals, kiosks, mobile apps, and AI workflows across 12 key sectors."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {industriesData.map((ind, idx) => {
              const color = (["yellow", "red", "blue"] as const)[idx % 3];
              return (
                <ColorCard
                  key={ind.slug}
                  color={color}
                  borderPosition="bottom"
                  className="flex flex-col justify-between"
                >
                  <div>
                    <div className="mb-3 overflow-hidden rounded-xl bg-zinc-100">
                      <Image
                        src={pageAsset(
                          "industry",
                          industryPageKeyMap[ind.slug] || "education",
                          "card"
                        )}
                        alt={ind.name}
                        width={360}
                        height={180}
                        className="h-32 w-full object-cover"
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-[#E03A2F]">
                        {ind.shortLabel}
                      </span>
                      <span className="rounded-full bg-zinc-100 px-3 py-1 text-[11px] font-bold text-[#222222]">
                        {ind.mockupMetric}
                      </span>
                    </div>
                    <h2 className="mt-4 text-lg font-bold text-[#222222]">
                      {ind.name}
                    </h2>
                    <p className="mt-2 text-sm text-[#6B7280]">
                      {ind.description}
                    </p>
                  </div>

                  <Link
                    href={`/industries/${ind.slug}`}
                    className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#E03A2F] hover:underline"
                  >
                    Explore Use-Cases <ArrowRight className="h-3.5 w-3.5" />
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
