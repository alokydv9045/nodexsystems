"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import { Award, CheckCircle2, Layers, Users } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { ShapeLayer } from "@/components/ui/ShapeLayer";
import { shapeAsset } from "@/lib/assets";

function CountUpNumber({ target, suffix }: { target: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    let frame = 0;
    const totalFrames = 28;
    const timer = setInterval(() => {
      frame += 1;
      const progress = frame / totalFrames;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.max(1, Math.round(target * eased)));
      if (frame >= totalFrames) {
        setCount(target);
        clearInterval(timer);
      }
    }, 28);
    return () => clearInterval(timer);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {inView ? count : 0}
      {suffix}
    </span>
  );
}

export function MilestonesSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <SectionHeading
            title="Milestone Moments"
            subtitle="Real numbers from our engineering studio — every system shipped, maintained, and backed by accountable developers."
          />

          <div className="mt-8 space-y-5">
            {siteConfig.milestones.map((stat, idx) => {
              const circleTheme = (["ocean", "sunset", "coral"] as const)[idx % 3];
              return (
                <div key={stat.label} className="relative">
                  <ShapeLayer
                    src={shapeAsset("circle", circleTheme)}
                    width={52}
                    height={52}
                    className="absolute -right-2 -top-2 z-10 opacity-80"
                  />
                  <ColorCard color={stat.color} borderPosition="left">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-5">
                      <div className="shrink-0 text-3xl font-extrabold text-[#222222] sm:w-24 sm:text-4xl">
                        <CountUpNumber target={stat.value} suffix={stat.suffix} />
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-[#222222]">
                          {stat.label}
                        </h3>
                        <p className="mt-1 text-sm text-[#6B7280]">{stat.desc}</p>
                      </div>
                    </div>
                  </ColorCard>
                </div>
              );
            })}
          </div>
        </div>

        {/* Right Visual Card */}
        <div className="lg:col-span-5">
          <div className="rounded-[32px] bg-[#222222] p-6 text-white shadow-2xl sm:p-8">
            <div className="space-y-5">
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src="/assets/new/modern-workspace-growth-journey.png"
                  alt="NodeX Systems Growth Journey"
                  width={560}
                  height={560}
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>

              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#FAD200]">
                <Award className="h-4 w-4" />
                Built for Long-Term Reliability
              </div>

              <h3 className="text-xl font-bold leading-snug sm:text-2xl">
                From AI School ERPs to Startup MVPs
              </h3>
              <p className="text-sm leading-relaxed text-zinc-300">
                Every milestone reflects real production deployments — G.D. Goenka Admission Kiosks, Smart Test Systems, Shivani Clinic portals, QR Verification Suites, and FloodLens AI.
              </p>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <div className="rounded-2xl bg-white/10 p-3.5">
                  <Layers className="h-5 w-5 text-[#0099D6]" />
                  <p className="mt-1.5 text-sm font-bold">1–2 Week Sprints</p>
                  <p className="text-xs text-zinc-400">Weekly staging demo</p>
                </div>
                <div className="rounded-2xl bg-white/10 p-3.5">
                  <Users className="h-5 w-5 text-[#FAD200]" />
                  <p className="mt-1.5 text-sm font-bold">Direct Engineers</p>
                  <p className="text-xs text-zinc-400">Zero middleman lag</p>
                </div>
              </div>

              <div className="flex items-center gap-2 border-t border-white/10 pt-4 text-xs text-zinc-300">
                <CheckCircle2 className="h-4 w-4 text-emerald-400" />
                <span>30–90 days complimentary post-launch stabilization</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
