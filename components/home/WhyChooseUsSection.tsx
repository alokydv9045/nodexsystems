import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { Reveal } from "@/components/ui/Reveal";
import { PackIcon } from "@/components/ui/PackIcon";
import { ShapeLayer } from "@/components/ui/ShapeLayer";
import { shapeAsset } from "@/lib/assets";

export function WhyChooseUsSection() {
  return (
    <section className="py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          {/* Left 4 ColorCards */}
          <div className="lg:col-span-7">
            <SectionHeading
              title="Why Choose NodeX Systems?"
              subtitle="AI-first engineering, senior IT solution consulting, and transparent sprint delivery — built for schools, startups, and enterprises."
            />

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {siteConfig.whyChooseUs.map((item, idx) => (
                <Reveal key={item.title} delay={idx * 0.05}>
                  <ColorCard
                    color={item.color}
                    borderPosition="left"
                    className="h-full"
                  >
                    <h3 className="text-base font-bold text-[#222222]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                      {item.desc}
                    </p>
                  </ColorCard>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right Engineering Guarantee Visual */}
          <Reveal className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-[28px] bg-gradient-to-br from-[#FFFBEB] via-white to-red-50 p-6 shadow-xl ring-1 ring-zinc-200/80 sm:p-8">
              <ShapeLayer
                src={shapeAsset("squiggle", "coral")}
                width={140}
                height={140}
                className="absolute -right-6 -top-6 opacity-30"
              />
              <div className="overflow-hidden rounded-2xl">
                <Image
                  src="/assets/new/glowing-shield-of-tech-benefits.png"
                  alt="NodeX Systems Security and Tech Benefits"
                  width={560}
                  height={560}
                  className="h-auto w-full rounded-2xl object-cover"
                />
              </div>

              <h3 className="mt-5 text-2xl font-extrabold text-[#222222]">
                Production Standards From Day One
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#6B7280]">
                Every pull request is typed, validated, and reviewed before it reaches your staging URL.
              </p>

              <ul className="mt-6 space-y-3 text-sm font-medium text-[#222222]">
                <li className="flex items-center gap-2.5">
                  <PackIcon name="check" size={20} variant="tile" className="rounded" />
                  Strict TypeScript &amp; Zod input validation
                </li>
                <li className="flex items-center gap-2.5">
                  <PackIcon name="shield" size={20} variant="tile" className="rounded" />
                  RBAC authorization &amp; OWASP API hardening
                </li>
                <li className="flex items-center gap-2.5">
                  <PackIcon name="bolt" size={20} variant="tile" className="rounded" />
                  90+ Lighthouse Mobile &amp; SEO readiness
                </li>
              </ul>

              {/* H7 About Us Strip with Red Folded Corner */}
              <div className="relative mt-8 overflow-hidden rounded-2xl bg-white p-5 shadow-md ring-1 ring-zinc-100">
                <span
                  aria-hidden="true"
                  className="absolute right-0 top-0 h-0 w-0 border-b-[28px] border-l-[28px] border-b-transparent border-l-transparent border-r-[28px] border-r-[#E03A2F] border-t-[28px] border-t-[#E03A2F]"
                />
                <p className="text-xs font-bold uppercase tracking-wider text-[#E03A2F]">
                  Meet the Team
                </p>
                <p className="mt-1 pr-6 text-sm font-semibold text-[#222222]">
                  Built by an experienced full-stack engineering team to give startups and institutions reliable production software.
                </p>
                <Link
                  href="/about"
                  className="mt-4 inline-flex items-center gap-2 rounded-lg bg-[#222222] px-4 py-2 text-xs font-bold text-white transition hover:bg-[#E03A2F]"
                >
                  About Us
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
