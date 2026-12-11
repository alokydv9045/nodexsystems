import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { caseStudiesData } from "@/data/content";
import { pageAsset } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";
import { BackgroundGrid } from "@/components/aceternity/BackgroundGrid";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { EstimateBannerSection } from "@/components/home/EstimateBannerSection";

const caseStudyHeroMap: Record<string, string> = {
  "gd-goenka-admission-kiosk": pageAsset("solution", "admission-kiosk", "hero"),
  "qr-employee-certificate-verification": pageAsset("solution", "qr-verification", "hero"),
  "floodlens-ai-damage-mapping": pageAsset("industry", "energy", "hero"),
};

export function generateStaticParams() {
  return caseStudiesData.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const cs = caseStudiesData.find((c) => c.slug === slug);
  if (!cs) return { title: "Case Study Not Found" };
  return buildPageMetadata({
    title: cs.title,
    description: cs.tagline,
    path: `/case-studies/${cs.slug}`,
  });
}

export default async function CaseStudyDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const cs = caseStudiesData.find((c) => c.slug === slug);
  if (!cs) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-[#222222] py-16 text-white lg:py-24">
        <BackgroundGrid dark />
        <Spotlight color="rgba(250, 210, 0, 0.16)" />
        <div className="relative z-10 mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <span className="inline-block rounded-full bg-[#FAD200] px-3 py-1 text-xs font-bold text-[#222222]">
            {cs.badgeText} · {cs.industry}
          </span>
          <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">
            {cs.title}
          </h1>
          <p className="mt-3 text-base text-zinc-300 sm:text-lg">
            Client: {cs.client} — {cs.tagline}
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {cs.results.map((r) => (
              <div key={r.label} className="rounded-2xl bg-white/10 p-6">
                <p className="text-3xl font-extrabold text-[#FAD200]">
                  {r.value}
                </p>
                <p className="mt-1 text-xs font-medium text-zinc-300">
                  {r.label}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 overflow-hidden rounded-3xl bg-white/5 ring-1 ring-white/10">
            <Image
              src={caseStudyHeroMap[cs.slug] || pageAsset("resources", "case-studies", "hero")}
              alt={cs.title}
              width={960}
              height={420}
              className="h-56 w-full object-cover sm:h-72"
            />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-4xl space-y-10 px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-zinc-200 bg-white p-7">
            <h2 className="text-xl font-bold text-[#222222]">The Challenge</h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
              {cs.challenge}
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-white p-7">
            <h2 className="text-xl font-bold text-[#222222]">
              Architecture &amp; Solution
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
              {cs.solution}
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {cs.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-[#222222]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>

          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-bold text-[#E03A2F] hover:underline"
          >
            Explore More Case Studies <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <EstimateBannerSection />
    </>
  );
}
