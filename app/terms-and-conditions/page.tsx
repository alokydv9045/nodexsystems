import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { pageAsset } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Terms & Conditions",
  description: `Terms and Conditions for ${siteConfig.legalName}.`,
};

export default function TermsPage() {
  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-zinc-100">
          <Image
            src={pageAsset("utility", "terms", "banner")}
            alt="NodeX Systems Terms and Conditions"
            width={900}
            height={260}
            className="h-40 w-full object-cover"
          />
        </div>
        <h1 className="text-3xl font-extrabold text-[#222222]">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-[#6B7280]">Last updated: December 2026</p>
        <p className="text-sm leading-relaxed text-zinc-700">
          By accessing {siteConfig.domain}, you agree to these terms governing website usage and project estimation requests with {siteConfig.legalName} (Registered Office: {siteConfig.contact.address}).
        </p>
        <h2 className="text-lg font-bold text-[#222222]">1. Estimates &amp; Scope</h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          Automated or initial estimates provided via our website are preliminary. Final pricing, milestones, and SLAs are confirmed in a written Statement of Work (SOW) signed by both parties.
        </p>
        <h2 className="text-lg font-bold text-[#222222]">2. Intellectual Property</h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          Unless otherwise specified in a written SOW, custom client deliverables transfer full source-code ownership upon milestone settlement.
        </p>
        <h2 className="text-lg font-bold text-[#222222]">3. Official Communication</h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          Official NodeX Systems correspondence is sent only from @{siteConfig.domain} email addresses.
        </p>
      </div>
    </section>
  );
}
