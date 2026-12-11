import type { Metadata } from "next";
import Image from "next/image";
import { FaqsSection } from "@/components/home/FaqsSection";
import { EstimateBannerSection } from "@/components/home/EstimateBannerSection";
import { pageAsset } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Frequently Asked Questions (FAQs)",
  description:
    "Answers to common questions about NodeX Systems services, AI School ERP, startup MVP timelines, security, pricing, and source-code ownership.",
  path: "/faqs",
});

export default function FaqsPage() {
  return (
    <>
      <section className="bg-[#222222] py-12 text-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="overflow-hidden rounded-2xl bg-white/5 ring-1 ring-white/10">
            <Image
              src={pageAsset("utility", "faqs", "banner")}
              alt="NodeX Systems Frequently Asked Questions"
              width={1200}
              height={320}
              className="h-44 w-full object-cover sm:h-56"
            />
          </div>
        </div>
      </section>
      <FaqsSection />
      <EstimateBannerSection />
    </>
  );
}
