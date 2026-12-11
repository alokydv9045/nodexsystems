import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudiesData } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { pageAsset } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";

const caseStudyCovers: Record<string, string> = {
  "gd-goenka-admission-kiosk": pageAsset("solution", "admission-kiosk", "card"),
  "qr-employee-certificate-verification": pageAsset("solution", "qr-verification", "card"),
  "floodlens-ai-damage-mapping": pageAsset("industry", "energy", "card"),
};

export const metadata: Metadata = buildPageMetadata({
  title: "Case Studies — Production Software & AI Deployments",
  description:
    "Deep dives into real software systems built by NodeX Systems: G.D. Goenka Admission Kiosk, QR Verification System, and FloodLens AI.",
  path: "/case-studies",
  keywords: [
    "NodeX Systems Case Studies",
    "School Admission Kiosk Case Study",
    "QR Verification Case Study",
    "FloodLens AI",
  ],
});

export default function CaseStudiesPage() {
  return (
    <section className="bg-zinc-50/70 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Case Studies"
          subtitle="How we solved real operational bottlenecks with custom engineering."
        />

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {caseStudiesData.map((cs) => (
            <ColorCard
              key={cs.slug}
              color={cs.accentColor}
              borderPosition="bottom"
              className="flex flex-col justify-between"
            >
              <div>
                <div className="mb-4 overflow-hidden rounded-xl bg-zinc-100">
                  <Image
                    src={caseStudyCovers[cs.slug] || pageAsset("resources", "case-studies", "card")}
                    alt={cs.title}
                    width={380}
                    height={200}
                    className="h-36 w-full object-cover"
                  />
                </div>
                <span className="inline-block rounded-full bg-zinc-100 px-3 py-1 text-[10px] font-bold uppercase text-[#222222]">
                  {cs.industry}
                </span>
                <h2 className="mt-3 text-xl font-bold text-[#222222]">
                  {cs.title}
                </h2>
                <p className="mt-1 text-xs font-medium text-[#E03A2F]">
                  {cs.client}
                </p>
                <p className="mt-3 text-sm text-[#6B7280]">{cs.tagline}</p>

                <div className="mt-5 grid grid-cols-3 gap-2 rounded-xl bg-zinc-50 p-3 text-center">
                  {cs.results.map((r) => (
                    <div key={r.label}>
                      <p className="text-sm font-extrabold text-[#222222]">
                        {r.value}
                      </p>
                      <p className="text-[10px] text-[#6B7280]">{r.label}</p>
                    </div>
                  ))}
                </div>
              </div>

              <Link
                href={`/case-studies/${cs.slug}`}
                className="mt-6 inline-flex items-center gap-1.5 text-xs font-bold text-[#E03A2F] hover:underline"
              >
                Read Full Case Study <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </ColorCard>
          ))}
        </div>
      </div>
    </section>
  );
}
