import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Code2,
  Compass,
  Handshake,
  Lightbulb,
  Rocket,
  ShieldCheck,
  Target,
  Users,
} from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { buildBreadcrumbJsonLd, buildPageMetadata } from "@/lib/seo";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { BackgroundGrid } from "@/components/aceternity/BackgroundGrid";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { Timeline } from "@/components/aceternity/Timeline";
import { EstimateBannerSection } from "@/components/home/EstimateBannerSection";

export const metadata: Metadata = buildPageMetadata({
  title: "About Us — Vision, Mission & Engineering Standards",
  description:
    "Discover NodeX Systems Private Limited — our vision, mission, core values, Startup India & Startup UP recognitions, and production software engineering standards.",
  path: "/about",
  keywords: [
    "About NodeX Systems",
    "NodeX Systems Vision and Mission",
    "AI EdTech Company India",
    "Startup India Recognized Software Company",
    "Startup UP Software Engineering",
  ],
});

const coreValues = [
  {
    title: "Innovation with Purpose",
    description:
      "We apply AI, automation, and modern web engineering where they solve real operational bottlenecks — never hype for its own sake.",
    icon: Lightbulb,
    color: "yellow" as const,
  },
  {
    title: "Engineering Integrity",
    description:
      "Schema-first databases, strict TypeScript, server-side validation, and clean modular architecture you can scale for years.",
    icon: ShieldCheck,
    color: "red" as const,
  },
  {
    title: "Radical Transparency",
    description:
      "Clear sprint milestones, weekly staging URLs, honest feasibility feedback, and zero hidden costs or vendor lock-in.",
    icon: Handshake,
    color: "blue" as const,
  },
  {
    title: "Outcome & Speed",
    description:
      "Focused 1–2 week Agile iterations that take startups from idea to live MVP and campuses from manual registers to smart automation.",
    icon: Rocket,
    color: "yellow" as const,
  },
];

export default function AboutPage() {
  const breadcrumbJsonLd = buildBreadcrumbJsonLd([
    { name: "Home", path: "/" },
    { name: "About Us", path: "/about" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#222222] py-16 text-white lg:py-24">
        <BackgroundGrid dark />
        <Spotlight color="rgba(224, 58, 47, 0.2)" />
        <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-7">
            <span className="inline-block rounded-full bg-[#FAD200] px-3 py-1 text-xs font-bold text-[#222222]">
              About {siteConfig.legalName}
            </span>
            <h1 className="mt-4 text-3xl font-extrabold sm:text-5xl">
              AI-Powered Software &amp; EdTech Engineering Built for Scale
            </h1>
            <p className="mt-5 text-base leading-relaxed text-zinc-300 sm:text-lg">
              Incorporated on {siteConfig.incorporatedOn} under the Companies Act, 2013,{" "}
              {siteConfig.legalName} is a Startup India &amp; Startup UP recognized technology company. We architect and deliver AI-powered School ERPs, smart test &amp; admission systems, startup MVPs, modern e-commerce, AI assistants, and senior IT solution consulting.
            </p>
          </div>
          <div className="flex justify-center lg:col-span-5">
            <div className="w-full max-w-[340px] overflow-hidden rounded-3xl bg-white p-2.5 shadow-2xl">
              <Image
                src="/assets/new/modern-workspace-growth-journey.png"
                alt="NodeX Systems Team & Growth Journey"
                width={480}
                height={480}
                className="h-auto w-full rounded-2xl object-contain"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="bg-zinc-50/80 py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Vision & Mission"
            subtitle="The purpose guiding every platform, AI workflow, and line of code we ship."
          />

          <div className="mt-10 grid gap-6 lg:grid-cols-2">
            <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-white p-7 shadow-sm sm:p-9">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E03A2F]/10 text-[#E03A2F]">
                <Compass className="h-6 w-6" />
              </div>
              <span className="mt-5 block text-xs font-bold uppercase tracking-wider text-[#E03A2F]">
                Our Vision
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-[#222222]">
                Empowering Institutions &amp; Builders with Intelligent Software
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
                To become a trusted global engineering partner for educational institutions, ambitious startups, and growing enterprises — transforming manual, fragmented operations into intelligent, AI-assisted digital systems that are reliable, secure, and effortless to use.
              </p>
            </div>

            <div className="relative overflow-hidden rounded-3xl border border-zinc-200 bg-[#222222] p-7 text-white shadow-sm sm:p-9">
              <div className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#FAD200]/15 text-[#FAD200]">
                <Target className="h-6 w-6" />
              </div>
              <span className="mt-5 block text-xs font-bold uppercase tracking-wider text-[#FAD200]">
                Our Mission
              </span>
              <h2 className="mt-2 text-2xl font-extrabold text-white">
                Production-Grade Execution, Zero Compromise
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-zinc-300 sm:text-base">
                To design and ship high-impact AI School ERPs, smart admission &amp; assessment portals, startup MVPs, modern commerce, and bespoke AI assistants using clean full-stack architecture, transparent weekly sprints, and 100% client source-code ownership.
              </p>
            </div>
          </div>

          {/* Core Values */}
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {coreValues.map((val) => {
              const Icon = val.icon;
              return (
                <ColorCard key={val.title} color={val.color} borderPosition="bottom">
                  <Icon className="h-6 w-6 text-[#222222]" />
                  <h3 className="mt-4 text-base font-bold text-[#222222]">
                    {val.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                    {val.description}
                  </p>
                </ColorCard>
              );
            })}
          </div>
        </div>
      </section>

      {/* Engineering Principles & Corporate Recognition */}
      <section className="py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            title="Our Engineering Principles"
            subtitle="Every system we ship is built to be understood, maintained, and scaled by real teams."
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <ColorCard color="yellow" borderPosition="left">
              <Code2 className="h-6 w-6 text-[#E03A2F]" />
              <h2 className="mt-4 text-lg font-bold text-[#222222]">
                Clean Architecture First
              </h2>
              <p className="mt-2 text-sm text-[#6B7280]">
                Schema-first data design, strict TypeScript, and modular services so your product stays fast as features grow.
              </p>
            </ColorCard>

            <ColorCard color="red" borderPosition="left">
              <ShieldCheck className="h-6 w-6 text-[#0099D6]" />
              <h2 className="mt-4 text-lg font-bold text-[#222222]">
                Security &amp; Ownership
              </h2>
              <p className="mt-2 text-sm text-[#6B7280]">
                Server-side Zod validation, RBAC authorization, and 100% repository ownership transferred to your organization.
              </p>
            </ColorCard>

            <ColorCard color="blue" borderPosition="left">
              <Users className="h-6 w-6 text-amber-500" />
              <h2 className="mt-4 text-lg font-bold text-[#222222]">
                Direct Collaboration
              </h2>
              <p className="mt-2 text-sm text-[#6B7280]">
                Talk directly with the engineers writing your code, with weekly staging demos and transparent sprint tracking.
              </p>
            </ColorCard>
          </div>

          {/* Corporate Registration & Official Recognitions */}
          <div className="mt-14 rounded-3xl border border-zinc-200 bg-zinc-50/70 p-6 sm:p-8">
            <h2 className="text-xl font-bold text-[#222222]">
              Corporate Registration &amp; Official Recognitions
            </h2>
            <p className="mt-1 text-xs text-[#6B7280]">
              {siteConfig.incorporationAuthority} · Incorporated {siteConfig.incorporatedOn}
            </p>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <div className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200/70">
                <p className="text-xs font-bold uppercase tracking-wider text-[#E03A2F]">
                  Company Profile
                </p>
                <dl className="mt-3 space-y-2.5 text-sm">
                  <div>
                    <dt className="text-xs text-[#6B7280]">Legal Entity</dt>
                    <dd className="font-bold text-[#222222]">{siteConfig.legalName}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B7280]">Registered Office</dt>
                    <dd className="text-[#222222]">{siteConfig.contact.address}</dd>
                  </div>
                  <div>
                    <dt className="text-xs text-[#6B7280]">Official Contact</dt>
                    <dd className="font-medium text-[#222222]">
                      {siteConfig.contact.emailInfo} · {siteConfig.contact.phone}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl bg-white p-5 ring-1 ring-zinc-200/70">
                <p className="text-xs font-bold uppercase tracking-wider text-[#0099D6]">
                  Government &amp; Ecosystem Recognitions
                </p>
                <div className="mt-3 space-y-3">
                  {siteConfig.recognitionBadges.map((badge) => (
                    <div
                      key={badge.title}
                      className="flex items-center justify-between gap-3 rounded-xl bg-zinc-50 px-4 py-3"
                    >
                      <div>
                        <p className="text-sm font-bold text-[#222222]">{badge.title}</p>
                        <p className="text-xs text-[#6B7280]">{badge.issuer}</p>
                      </div>
                      <span className="shrink-0 rounded-md bg-white px-2.5 py-1 font-mono text-xs font-semibold text-[#222222] ring-1 ring-zinc-200">
                        {badge.year}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-14 max-w-3xl">
            <h2 className="mb-6 text-2xl font-bold text-[#222222]">
              How We Ship Production Systems
            </h2>
            <Timeline
              entries={[
                {
                  step: 1,
                  title: "Requirement & Schema Architecture",
                  description:
                    "We map user journeys, edge cases, and MongoDB/PostgreSQL schemas before writing UI code.",
                },
                {
                  step: 2,
                  title: "Weekly Staging Sprint Demos",
                  description:
                    "Every 1–2 weeks you test real working builds on a live staging URL with zero surprises.",
                },
                {
                  step: 3,
                  title: "Security, Performance & Handover",
                  description:
                    "Zod validation, RBAC checks, PM2/Nginx VPS deployment, and 30–90 days complimentary support.",
                },
              ]}
            />
          </div>

          <div className="mt-10">
            <Link
              href="/case-studies"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#E03A2F] hover:underline"
            >
              See Our Production Case Studies <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      <EstimateBannerSection />
    </>
  );
}
