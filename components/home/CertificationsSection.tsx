import { ShieldCheck } from "lucide-react";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { Reveal } from "@/components/ui/Reveal";

export function CertificationsSection() {
  if (!siteConfig.certifications.length) return null;

  return (
    <section className="py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Registrations & Engineering Standards"
          subtitle="Verified business registrations and security practices we follow across every client engagement."
        />

        <div className="mt-9 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {siteConfig.certifications.map((cert, idx) => (
            <Reveal key={cert.name} delay={idx * 0.05}>
              <ColorCard
                color={cert.color}
                borderPosition="bottom"
                className="flex h-full flex-col items-start justify-between"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-zinc-100 text-[#222222]">
                  <ShieldCheck className="h-5 w-5 text-[#E03A2F]" />
                </div>
                <div className="mt-4">
                  <h3 className="text-sm font-bold text-[#222222]">
                    {cert.name}
                  </h3>
                  <p className="mt-1 text-xs text-[#6B7280]">{cert.subtitle}</p>
                </div>
              </ColorCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
