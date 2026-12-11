import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { solutionsData } from "@/data/content";
import { pageAsset, solutionPageKeyMap } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";
import { BackgroundGrid } from "@/components/aceternity/BackgroundGrid";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { QuickHireForm } from "@/components/forms/QuickHireForm";

export function generateStaticParams() {
  return solutionsData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const sol = solutionsData.find((s) => s.slug === slug);
  if (!sol) return { title: "Solution Not Found" };
  return buildPageMetadata({
    title: sol.title,
    description: sol.tagline,
    path: `/solutions/${sol.slug}`,
  });
}

export default async function SolutionDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const sol = solutionsData.find((s) => s.slug === slug);
  if (!sol) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-[#222222] py-16 text-white lg:py-20">
        <BackgroundGrid dark />
        <Spotlight color="rgba(250, 210, 0, 0.16)" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#FAD200] px-3 py-1 text-xs font-bold text-[#222222]">
              {sol.idealFor}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              {sol.title}
            </h1>
            <p className="mt-4 text-base text-zinc-300 sm:text-lg">
              {sol.tagline}
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-xs font-bold uppercase text-[#E03A2F]">
                  The Problem
                </p>
                <p className="mt-2 text-sm text-zinc-200">{sol.problem}</p>
              </div>
              <div className="rounded-2xl bg-white/10 p-5">
                <p className="text-xs font-bold uppercase text-[#FAD200]">
                  NodeX Solution
                </p>
                <p className="mt-2 text-sm text-zinc-200">{sol.solution}</p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
              <Image
                src={pageAsset("solution", solutionPageKeyMap[sol.slug] || "qr-verification", "hero")}
                alt={sol.title}
                width={640}
                height={240}
                className="h-44 w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuickHireForm roleTitle={`${sol.title} Demo`} slug={`solution-${sol.slug}`} />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#222222]">
            Included Capabilities
          </h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {sol.features.map((f) => (
              <div
                key={f}
                className="flex items-center gap-3 rounded-2xl border border-zinc-200 bg-white p-5"
              >
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#E03A2F]" />
                <span className="text-sm font-semibold text-[#222222]">{f}</span>
              </div>
            ))}
          </div>

          <div className="mt-8">
            <Link
              href="/solutions"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#222222] hover:text-[#E03A2F]"
            >
              View All NodeX Solutions <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
