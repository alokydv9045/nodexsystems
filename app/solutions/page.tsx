import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { solutionsData } from "@/data/content";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ColorCard } from "@/components/ui/ColorCard";
import { pageAsset, solutionPageKeyMap } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Ready-to-Deploy AI & EdTech Software Solutions",
  description:
    "NodeX productized platforms: AI School ERP, Smart Test System, QR Verification System, Admission Assessment Kiosk, and AI Interview Assistant.",
  path: "/solutions",
  keywords: [
    "AI School ERP",
    "Smart Test System",
    "Admission Kiosk Software",
    "QR Verification System",
    "AI Interview Assistant",
  ],
});

export default function SolutionsPage() {
  return (
    <section className="bg-zinc-50/70 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="NodeX Productized Solutions"
          subtitle="Battle-tested software platforms you can deploy for your school, HR department, or hiring team in days."
        />

        <div className="mt-10 grid gap-7 lg:grid-cols-3">
          {solutionsData.map((sol, idx) => {
            const color = (["red", "yellow", "blue"] as const)[idx % 3];
            return (
              <ColorCard
                key={sol.slug}
                color={color}
                borderPosition="bottom"
                className="flex flex-col justify-between"
              >
                <div>
                  <div className="mb-4 overflow-hidden rounded-xl bg-zinc-100">
                    <Image
                      src={pageAsset(
                        "solution",
                        solutionPageKeyMap[sol.slug] || "qr-verification",
                        "card"
                      )}
                      alt={sol.title}
                      width={380}
                      height={200}
                      className="h-36 w-full object-cover"
                    />
                  </div>
                  <h2 className="text-xl font-bold text-[#222222]">{sol.title}</h2>
                  <p className="mt-2 text-sm text-[#6B7280]">{sol.tagline}</p>

                  <ul className="mt-5 space-y-2">
                    {sol.features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-xs text-[#222222]">
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#E03A2F]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-6 border-t border-zinc-100 pt-4">
                  <p className="text-xs font-semibold text-[#6B7280]">
                    {sol.pricingNote}
                  </p>
                  <Link
                    href={`/solutions/${sol.slug}`}
                    className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#E03A2F] hover:underline"
                  >
                    Explore &amp; Request Demo <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </ColorCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}
