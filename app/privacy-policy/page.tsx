import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { pageAsset } from "@/lib/assets";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${siteConfig.legalName}.`,
};

export default function PrivacyPolicyPage() {
  return (
    <section className="py-14 lg:py-20">
      <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-zinc-100">
          <Image
            src={pageAsset("utility", "privacy-policy", "banner")}
            alt="NodeX Systems Privacy Policy"
            width={900}
            height={260}
            className="h-40 w-full object-cover"
          />
        </div>
        <h1 className="text-3xl font-extrabold text-[#222222]">
          Privacy Policy
        </h1>
        <p className="text-xs text-[#6B7280]">Last updated: December 2026</p>
        <p className="text-sm leading-relaxed text-zinc-700">
          {siteConfig.legalName} (Registered Office: {siteConfig.contact.address}) (&ldquo;NodeX Systems&rdquo;, &ldquo;we&rdquo;, &ldquo;our&rdquo;) respects your privacy. This policy explains what information we collect through {siteConfig.domain} and how we protect it.
        </p>
        <h2 className="text-lg font-bold text-[#222222]">1. Information We Collect</h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          When you submit a quote request, project estimate, newsletter signup, or career application, we collect the contact details and project brief you voluntarily provide (such as name, work email, phone number, company, and project notes).
        </p>
        <h2 className="text-lg font-bold text-[#222222]">2. How We Use Information</h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          We use your information strictly to prepare project estimates, respond to inquiries, deliver engineering updates you subscribed to, and evaluate job applications. We never sell or rent your data to third parties.
        </p>
        <h2 className="text-lg font-bold text-[#222222]">3. Security &amp; Contact</h2>
        <p className="text-sm leading-relaxed text-zinc-700">
          All form submissions are validated server-side and transmitted over HTTPS. To request deletion of your data, email{" "}
          <a href={`mailto:${siteConfig.contact.emailInfo}`} className="font-semibold text-[#E03A2F] underline">
            {siteConfig.contact.emailInfo}
          </a>.
        </p>
      </div>
    </section>
  );
}
