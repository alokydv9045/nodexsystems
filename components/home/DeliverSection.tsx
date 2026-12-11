import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { PackIcon } from "@/components/ui/PackIcon";

const deliverItems = [
  {
    title: "AI-Powered School ERP & EdTech",
    desc: "Unified campus ERP, touchscreen admission kiosks, smart test systems, QR attendance, and fee automation.",
    href: "/services/ai-school-erp",
    iconName: "edu",
  },
  {
    title: "Startup MVPs & Modern Web",
    desc: "Fast, scalable Next.js, MERN, and SaaS platforms engineered from architecture to production launch.",
    href: "/services/mern-stack-development",
    iconName: "web",
  },
  {
    title: "Custom & Headless E-Commerce",
    desc: "High-converting Next.js, Shopify, and WooCommerce storefronts with Razorpay/Stripe and order ops.",
    href: "/services/ecommerce-development",
    iconName: "cart",
  },
  {
    title: "AI Assistants & IT Consulting",
    desc: "Custom RAG chatbots, AI interview assistants, workflow automation, and senior IT solution consulting.",
    href: "/services/it-solution-consulting",
    iconName: "aibot",
  },
];

export function DeliverSection() {
  return (
    <section className="bg-zinc-50/70 py-16 lg:py-24">
      <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        {/* Left 3D Illustration */}
        <Reveal className="flex justify-center lg:col-span-5">
          <div className="relative w-full max-w-[420px] overflow-hidden rounded-[32px] bg-white p-3 shadow-[0_20px_50px_rgba(0,0,0,0.07)] ring-1 ring-zinc-100">
            <Image
              src="/assets/new/modern-teamwork-and-digital-analytics.png"
              alt="NodeX Modern Teamwork and Digital Analytics"
              width={560}
              height={560}
              className="h-auto w-full rounded-[24px] object-cover"
            />
          </div>
        </Reveal>

        {/* Right Service List */}
        <div className="lg:col-span-7">
          <SectionHeading
            title="What Do We Deliver?"
            subtitle="From AI-powered School ERPs and smart test systems to startup MVPs, e-commerce, and IT solution consulting."
          />

          <div className="mt-8 space-y-4">
            {deliverItems.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <Link
                  href={item.href}
                  className="group flex items-start gap-4 rounded-2xl bg-white p-5 shadow-sm ring-1 ring-zinc-100 transition hover:-translate-y-0.5 hover:shadow-md hover:ring-[#E03A2F]/30"
                >
                  <PackIcon
                    name={item.iconName}
                    size={48}
                    variant="tile"
                    className="rounded-xl transition-transform group-hover:scale-105"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="text-base font-bold text-[#222222] group-hover:text-[#E03A2F]">
                        {item.title}
                      </h3>
                      <ArrowRight className="h-4 w-4 text-zinc-400 transition-transform group-hover:translate-x-1 group-hover:text-[#E03A2F]" />
                    </div>
                    <p className="mt-1 text-sm text-[#6B7280]">{item.desc}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
