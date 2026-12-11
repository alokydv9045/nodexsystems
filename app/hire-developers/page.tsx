import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { hireRolesData } from "@/data/hire";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { PackIcon } from "@/components/ui/PackIcon";
import { hireIconMap } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Hire Dedicated Developers",
  description:
    "Hire MERN stack, Next.js, React Native, Flutter, Python AI, UI/UX, and DevOps engineers from NodeX Systems.",
};

export default function HireDevelopersPage() {
  return (
    <section className="bg-zinc-50/70 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Hire Pre-Vetted Full-Stack & AI Developers"
          subtitle="Flexible hourly, part-time, and dedicated monthly retainers — onboarded into your Slack and Git workflow in 48 hours."
        />

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {hireRolesData.map((role, idx) => {
            const color = (["yellow", "red", "blue"] as const)[idx % 3];
            return (
              <ColorCard
                key={role.slug}
                color={color}
                borderPosition="left"
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#0099D6]">
                      {role.category}
                    </span>
                    <PackIcon
                      name={hireIconMap[role.slug] || "code"}
                      size={36}
                      variant="tile"
                      className="rounded-lg"
                    />
                  </div>
                  <h2 className="mt-2 text-lg font-bold text-[#222222]">
                    {role.title}
                  </h2>
                  <p className="mt-1.5 text-xs font-semibold text-[#E03A2F]">
                    {role.hourlyRate}
                  </p>
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {role.skills.slice(0, 4).map((sk) => (
                      <span
                        key={sk}
                        className="rounded-md bg-zinc-100 px-2.5 py-1 text-[11px] font-medium text-[#222222]"
                      >
                        {sk}
                      </span>
                    ))}
                  </div>
                </div>

                <Link
                  href={`/hire-developers/${role.slug}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-xs font-bold text-[#222222] hover:text-[#E03A2F]"
                >
                  View Role &amp; Hire <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </ColorCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
