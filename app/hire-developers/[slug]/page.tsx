import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { getHireRoleBySlug, hireRolesData } from "@/data/hire";
import { hirePageKeyMap, pageAsset } from "@/lib/assets";
import { QuickHireForm } from "@/components/forms/QuickHireForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { BackgroundGrid } from "@/components/aceternity/BackgroundGrid";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { FaqsSection } from "@/components/home/FaqsSection";

export function generateStaticParams() {
  return hireRolesData.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getHireRoleBySlug(slug);
  if (!role) return { title: "Role Not Found" };
  return {
    title: role.metaTitle,
    description: role.metaDescription,
  };
}

export default async function HireDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getHireRoleBySlug(slug);
  if (!role) notFound();

  return (
    <>
      <section className="relative overflow-hidden bg-[#222222] py-16 text-white lg:py-20">
        <BackgroundGrid dark />
        <Spotlight color="rgba(224, 58, 47, 0.2)" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <div className="flex items-center gap-2 text-xs font-semibold text-zinc-400">
              <Link href="/" className="hover:text-white">Home</Link>
              <span>/</span>
              <Link href="/hire-developers" className="hover:text-white">Hire Developers</Link>
              <span>/</span>
              <span className="text-[#FAD200]">{role.title}</span>
            </div>

            <h1 className="mt-5 text-3xl font-extrabold leading-tight sm:text-5xl">
              {role.heroHeadline}
            </h1>
            <p className="mt-4 text-base text-zinc-300 sm:text-lg">
              {role.heroSubtext}
            </p>

            <div className="mt-7 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-xs text-zinc-400">Hourly Retainer</p>
                <p className="mt-1 text-base font-bold text-[#FAD200]">
                  {role.hourlyRate}
                </p>
              </div>
              <div className="rounded-2xl bg-white/10 p-4">
                <p className="text-xs text-zinc-400">Monthly Dedicated (160h)</p>
                <p className="mt-1 text-base font-bold text-white">
                  {role.monthlyRate}
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
              <Image
                src={pageAsset("hire", hirePageKeyMap[role.slug] || "mern-next", "hero")}
                alt={role.title}
                width={640}
                height={240}
                className="h-44 w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-5">
            <QuickHireForm roleTitle={role.title} slug={role.slug} />
          </div>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Core Skills & Deliverables"
            subtitle="Every NodeX engineer follows strict Git, TypeScript, and documentation standards."
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-2">
            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <h2 className="text-base font-bold text-[#222222]">Technical Stack</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {role.skills.map((s) => (
                  <span
                    key={s}
                    className="rounded-full bg-zinc-100 px-3.5 py-1.5 text-xs font-semibold text-[#222222]"
                  >
                    {s}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-2xl border border-zinc-200 bg-white p-6">
              <h2 className="text-base font-bold text-[#222222]">Weekly Deliverables</h2>
              <ul className="mt-4 space-y-2.5">
                {role.deliverables.map((d) => (
                  <li key={d} className="flex items-center gap-2.5 text-sm text-[#6B7280]">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#E03A2F]" />
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <FaqsSection items={role.faqs} title={`Hiring ${role.title} — FAQs`} />
    </>
  );
}
