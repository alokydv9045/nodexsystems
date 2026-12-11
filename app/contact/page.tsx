import type { Metadata } from "next";
import Image from "next/image";
import { siteConfig } from "@/data/siteConfig";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PackIcon } from "@/components/ui/PackIcon";
import { pageAsset } from "@/lib/assets";
import { buildPageMetadata } from "@/lib/seo";
import { QuickHireForm } from "@/components/forms/QuickHireForm";

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us — Get a 48-Hour Engineering Proposal",
  description:
    "Contact NodeX Systems Private Limited for AI-powered School ERPs, EdTech platforms, startup MVPs, e-commerce, and senior IT solution consulting.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <section className="bg-zinc-50/70 py-14 lg:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          title="Contact NodeX Systems"
          subtitle="Have a project in mind or need technical consultation? Reach out directly to our engineering desk."
        />

        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-sm ring-1 ring-zinc-200/70">
              <Image
                src={pageAsset("company", "contact", "card")}
                alt="Contact NodeX Systems"
                width={420}
                height={220}
                className="h-40 w-full rounded-xl object-cover"
              />
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200/70">
              <div className="flex items-start gap-3.5">
                <PackIcon name="mail" size={36} variant="tile" className="rounded-lg" />
                <div>
                  <h2 className="text-sm font-bold text-[#222222]">Email Us</h2>
                  <p className="mt-1 text-sm text-[#6B7280]">
                    Sales &amp; General:{" "}
                    <a
                      href={`mailto:${siteConfig.contact.emailSales}`}
                      className="font-medium text-[#222222] hover:text-[#E03A2F]"
                    >
                      {siteConfig.contact.emailSales}
                    </a>
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200/70">
              <div className="flex items-start gap-3.5">
                <PackIcon name="phone" size={36} variant="tile" className="rounded-lg" />
                <div>
                  <h2 className="text-sm font-bold text-[#222222]">
                    Phone &amp; WhatsApp
                  </h2>
                  <p className="mt-1 text-sm text-[#6B7280]">
                    {siteConfig.contact.phone}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200/70">
              <div className="flex items-start gap-3.5">
                <PackIcon name="pin" size={36} variant="tile" className="rounded-lg" />
                <div>
                  <h2 className="text-sm font-bold text-[#222222]">
                    Registered Office
                  </h2>
                  <p className="mt-1 text-sm text-[#6B7280]">
                    {siteConfig.contact.address}
                  </p>
                </div>
              </div>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-zinc-200/70">
              <div className="flex items-start gap-3.5">
                <PackIcon name="clock" size={36} variant="tile" className="rounded-lg" />
                <div>
                  <h2 className="text-sm font-bold text-[#222222]">
                    Business Hours
                  </h2>
                  <p className="mt-1 text-sm text-[#6B7280]">
                    {siteConfig.contact.hours}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <QuickHireForm roleTitle="Software Project" slug="contact-page" />
          </div>
        </div>
      </div>
    </section>
  );
}
