import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { getServiceBySlug, servicesData } from "@/data/services";
import { pageAsset, servicePageKeyMap } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { Timeline } from "@/components/aceternity/Timeline";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { FaqsSection } from "@/components/home/FaqsSection";
import { EstimateBannerSection } from "@/components/home/EstimateBannerSection";

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return { title: "Service Not Found" };
  return buildPageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: `/services/${service.slug}`,
  });
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#222222] py-16 text-white lg:py-24">
        <Spotlight color="rgba(224, 58, 47, 0.2)" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold text-zinc-400">
              <Link href="/" className="hover:text-white">
                Home
              </Link>
              <span>/</span>
              <Link href="/services" className="hover:text-white">
                Services
              </Link>
              <span>/</span>
              <span className="text-[#FAD200]">{service.title}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              {service.heroHeadline}
            </h1>
            <p className="mt-4 text-base leading-relaxed text-zinc-300 sm:text-lg">
              {service.heroSubtext}
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Link
                href={`/estimate-project?service=${encodeURIComponent(service.title)}`}
                className="inline-flex items-center gap-2 rounded-xl bg-[#E03A2F] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#c83026]"
              >
                Estimate This Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 rounded-xl border border-white/20 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Talk to an Engineer
              </Link>
            </div>
          </div>

          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[360px] overflow-hidden rounded-3xl bg-white p-2.5 shadow-2xl">
              <Image
                src={pageAsset(
                  "services",
                  servicePageKeyMap[service.slug] || "web-cms-ecommerce",
                  "hero"
                )}
                alt={`${service.title} Illustration`}
                width={480}
                height={480}
                className="h-auto w-full rounded-2xl object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6 Feature Cards */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title={`What We Build in ${service.title}`}
            subtitle="Production-grade modules designed for long-term maintainability and security."
          />

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {service.features.map((feat, idx) => {
              const color = (["yellow", "red", "blue"] as const)[idx % 3];
              return (
                <ColorCard key={feat.title} color={color} borderPosition="left">
                  <CheckCircle2 className="h-5 w-5 text-[#E03A2F]" />
                  <h2 className="mt-3 text-base font-bold text-[#222222]">
                    {feat.title}
                  </h2>
                  <p className="mt-2 text-sm text-[#6B7280]">
                    {feat.description}
                  </p>
                </ColorCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5-Step Process */}
      <section className="bg-zinc-50/70 py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Delivery Process"
            subtitle="Structured 1–2 week Agile sprints with weekly staging demos."
          />

          <div className="mt-10 max-w-3xl">
            <Timeline entries={service.process} />
          </div>

          {/* Tech Used */}
          <div className="mt-12 rounded-2xl bg-white p-6 ring-1 ring-zinc-200/70">
            <p className="text-xs font-bold uppercase tracking-wider text-[#6B7280]">
              Technologies We Use
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {service.techUsed.map((t) => (
                <span
                  key={t}
                  className="rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-[#222222]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FaqsSection
        items={service.faqs}
        title={`${service.title} FAQs`}
        subtitle="Common questions about scope, ownership, and timelines."
      />

      <EstimateBannerSection />
    </>
  );
}
