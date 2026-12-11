import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { getIndustryBySlug, industriesData } from "@/data/industries";
import { industryPageKeyMap, pageAsset } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BackgroundGrid } from "@/components/aceternity/BackgroundGrid";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { EstimateBannerSection } from "@/components/home/EstimateBannerSection";

export function generateStaticParams() {
  return industriesData.map((i) => ({ slug: i.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) return { title: "Industry Not Found" };
  return buildPageMetadata({
    title: ind.metaTitle,
    description: ind.metaDescription,
    path: `/industries/${ind.slug}`,
  });
}

export default async function IndustryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const ind = getIndustryBySlug(slug);
  if (!ind) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-[#222222] py-16 text-white lg:py-24">
        <BackgroundGrid dark />
        <Spotlight color="rgba(0, 153, 214, 0.18)" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-400">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link href="/industries" className="hover:text-white">Industries</Link>
              <span>/</span>
              <span className="text-[#FAD200]">{ind.name}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              {ind.headline}
            </h1>
            <p className="mt-4 text-base text-zinc-300 sm:text-lg">
              {ind.description}
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`/estimate-project?service=${encodeURIComponent(ind.name)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E03A2F] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#c83026]"
              >
                Start Your {ind.shortLabel} Project
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-3xl bg-white/10 p-5 ring-1 ring-white/15">
              <div className="overflow-hidden rounded-2xl bg-white">
                <Image
                  src={pageAsset(
                    "industry",
                    industryPageKeyMap[ind.slug] || "education",
                    "hero"
                  )}
                  alt={ind.name}
                  width={420}
                  height={280}
                  className="h-48 w-full object-cover"
                />
              </div>
              <p className="mt-4 text-xs font-bold uppercase tracking-wider text-[#FAD200]">
                {ind.mockupTag}
              </p>
              <h2 className="mt-1 text-2xl font-bold">{ind.mockupTitle}</h2>
              <p className="mt-4 text-3xl font-extrabold text-[#FAD200]">
                {ind.mockupMetric}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={`Key ${ind.name} Capabilities`}
            subtitle="Custom modules we architect, test, and deploy for your workflows."
          />

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {ind.bullets.map((bullet) => (
              <div
                key={bullet}
                className="flex items-start gap-3 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm"
              >
                <span className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#E03A2F]" />
                <span className="text-sm font-semibold text-[#222222]">
                  {bullet}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <EstimateBannerSection />
    </>
  );
}
