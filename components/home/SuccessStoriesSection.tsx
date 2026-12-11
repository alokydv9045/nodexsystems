import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudiesData } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { Reveal } from "@/components/ui/Reveal";
import { Card3D } from "@/components/aceternity/Card3D";
import { pageAsset } from "@/lib/assets";

const caseStudyCovers: Record<string, string> = {
  "gd-goenka-admission-kiosk": pageAsset("solution", "admission-kiosk", "card"),
  "qr-employee-certificate-verification": pageAsset("solution", "qr-verification", "card"),
  "floodlens-ai-damage-mapping": pageAsset("industry", "energy", "card"),
};

export function SuccessStoriesSection() {
  const featured = caseStudiesData.filter((c) => c.featured);

  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Explore Our Success Stories"
          subtitle="Real systems engineered for schools, HR teams, and geospatial initiatives — with measurable operational outcomes."
          actionLabel="Explore More"
          actionHref="/case-studies"
        />

        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {featured.map((cs, idx) => (
            <Reveal key={cs.slug} delay={idx * 0.06}>
              <Card3D>
                <ColorCard
                  color={cs.accentColor}
                  borderPosition="bottom"
                  className="flex h-full flex-col justify-between p-0 overflow-hidden"
                >
                <div>
                  {/* Mockup header visual */}
                  <div className="relative bg-gradient-to-br from-zinc-900 to-[#222222] text-white">
                    <div className="relative h-36 w-full overflow-hidden">
                      <Image
                        src={caseStudyCovers[cs.slug] || pageAsset("home", "home", "card")}
                        alt={cs.title}
                        width={420}
                        height={220}
                        className="h-full w-full object-cover opacity-80"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#222222] via-[#222222]/40 to-transparent" />
                      <span className="absolute left-5 top-4 inline-block rounded-full bg-[#222222]/85 px-3 py-1 text-[10px] font-bold tracking-wider text-[#FAD200] backdrop-blur-sm">
                        {cs.badgeText}
                      </span>
                    </div>
                    <div className="px-6 pb-7 pt-2">
                      <h3 className="text-lg font-bold leading-snug">
                        {cs.title}
                      </h3>
                      <p className="mt-1 text-xs text-zinc-300">{cs.client}</p>
                    </div>

                    {/* Overlapping Round Stat Badge */}
                    <div className="absolute -bottom-5 right-6 flex h-12 w-12 items-center justify-center rounded-full bg-white text-xs font-extrabold text-[#222222] shadow-lg ring-2 ring-zinc-100">
                      {cs.results[0]?.value}
                    </div>
                  </div>

                  <div className="p-6 pt-8">
                    <p className="text-sm font-medium text-[#222222]">
                      {cs.tagline}
                    </p>
                    <p className="mt-2 line-clamp-3 text-xs leading-relaxed text-[#6B7280]">
                      {cs.solution}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {cs.tech.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="rounded-md bg-zinc-100 px-2.5 py-1 text-[11px] font-semibold text-[#222222]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="border-t border-zinc-100 px-6 py-4">
                  <Link
                    href={`/case-studies/${cs.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#E03A2F] hover:underline"
                  >
                    Read Case Study <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
                </ColorCard>
              </Card3D>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
