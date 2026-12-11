import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Calculator } from "lucide-react";

export function EstimateBannerSection() {
  return (
    <section className="py-10 lg:py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[32px] bg-[#222222] px-6 py-10 text-white shadow-2xl sm:px-10 lg:grid lg:grid-cols-12 lg:items-center lg:gap-8 lg:px-14 lg:py-12">
          <div className="lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold text-[#FAD200]">
              <Calculator className="h-3.5 w-3.5" />
              4-Step Interactive Estimator
            </div>
            <h2 className="mt-4 text-2xl font-extrabold leading-tight sm:text-3xl lg:text-4xl">
              Get Your Customized Project Estimate Now!
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300 sm:text-base">
              Planning an AI-powered School ERP, smart test portal, startup MVP, e-commerce store, or AI assistant? Get scope, architecture, and transparent pricing within 48 hours.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-4">
              <Link
                href="/estimate-project"
                className="inline-flex items-center gap-2 rounded-xl bg-[#E03A2F] px-7 py-3.5 text-sm font-bold text-white shadow-lg transition hover:bg-[#c83026]"
              >
                Estimate Your Project
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="text-sm font-semibold text-zinc-300 hover:text-white"
              >
                Or schedule a discovery call →
              </Link>
            </div>
          </div>

          <div className="relative z-10 mt-8 flex justify-center lg:col-span-5 lg:mt-0">
            <div className="w-full max-w-[330px] overflow-hidden rounded-3xl bg-[#222222] ring-1 ring-white/10">
              <Image
                src="/assets/new/project-estimate-desk-setup.png"
                alt="NodeX Project Estimate Desk Setup"
                width={480}
                height={480}
                className="h-auto w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
