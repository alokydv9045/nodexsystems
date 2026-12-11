import { siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { PackIcon } from "@/components/ui/PackIcon";
import { Reveal } from "@/components/ui/Reveal";

export function RecognitionSection() {
  if (!siteConfig.recognitionBadges.length) return null;

  return (
    <section className="py-12 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Official Recognition & Registrations"
          subtitle="NodeX Systems Private Limited is officially recognized under Startup India and Startup UP (StartinUP), and incorporated with the Ministry of Corporate Affairs."
        />

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {siteConfig.recognitionBadges.map((badge, idx) => (
            <Reveal key={badge.title} delay={idx * 0.06}>
              <ColorCard
                color={badge.color}
                borderPosition="bottom"
                className="flex h-full items-start gap-4"
              >
                <PackIcon
                  name={badge.iconName}
                  size={44}
                  variant="tile"
                  className="rounded-xl"
                />
                <div>
                  <span className="inline-block rounded-full bg-zinc-100 px-2.5 py-0.5 text-[10px] font-bold text-[#222222]">
                    Verified · {badge.year}
                  </span>
                  <h3 className="mt-2 text-base font-bold text-[#222222]">
                    {badge.title}
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#6B7280]">
                    {badge.issuer}
                  </p>
                </div>
              </ColorCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
