"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useQuoteModal } from "@/components/providers/QuoteModalProvider";
import { ShapeLayer } from "@/components/ui/ShapeLayer";
import { Spotlight } from "@/components/aceternity/Spotlight";
import { TextGenerateEffect } from "@/components/aceternity/TextGenerateEffect";
import { homeSectionAsset, shapeAsset } from "@/lib/assets";

export function HeroSection() {
  const { openQuoteModal } = useQuoteModal();

  return (
    <section className="relative overflow-hidden bg-white pb-16 pt-10 sm:pt-14 lg:pb-24 lg:pt-16">
      <Image
        src={homeSectionAsset("hero_background", "coral")}
        alt=""
        aria-hidden="true"
        fill
        className="pointer-events-none object-cover opacity-15"
      />
      <Spotlight color="rgba(224, 58, 47, 0.14)" />
      <ShapeLayer
        src={shapeAsset("dotgrid", "coral")}
        width={180}
        height={180}
        className="absolute left-6 top-6 opacity-35"
      />
      <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8">
        {/* Left Copy */}
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-200 bg-zinc-50 px-3.5 py-1.5 text-xs font-semibold text-[#222222]">
            <span className="h-2 w-2 rounded-full bg-[#E03A2F]" />
            AI-Powered Software · School ERP · EdTech · Startup MVPs
          </div>

          <h1 className="mt-5 text-4xl font-extrabold leading-[1.12] tracking-tight text-[#222222] sm:text-5xl lg:text-[54px]">
            <TextGenerateEffect words="AI-Powered Software That" />{" "}
            <span className="relative inline-block text-[#E03A2F]">
              Scales
              <svg
                aria-hidden="true"
                viewBox="0 0 180 14"
                className="absolute -bottom-1.5 left-0 w-full"
                fill="none"
              >
                <path
                  d="M2 10C45 3 120 2 178 9"
                  stroke="#FAD200"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            <TextGenerateEffect words="Your Vision" />
          </h1>

          <p className="mt-6 max-w-xl text-base leading-relaxed text-[#6B7280] sm:text-lg">
            NodeX Systems Private Limited engineers AI-powered School ERPs, smart
            admission &amp; test systems, startup MVPs, modern e-commerce
            platforms, and custom AI assistants — backed by senior IT solution
            consulting.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <button
              type="button"
              onClick={() => openQuoteModal(undefined, "hero-cta")}
              className="inline-flex w-full items-center justify-center gap-2.5 rounded-xl bg-[#222222] px-7 py-3.5 text-sm font-bold text-white shadow-[0_10px_25px_rgba(34,34,34,0.22)] ring-4 ring-zinc-100 transition hover:bg-[#E03A2F] sm:w-auto"
            >
              Get A Quote
              <ArrowRight className="h-4 w-4" />
            </button>

            <Link
              href="/estimate-project"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3.5 text-sm font-semibold text-[#222222] transition hover:border-[#222222] hover:bg-zinc-50 sm:w-auto"
            >
              Estimate Your Project
            </Link>
          </div>

          {/* Trust strip */}
          <div className="mt-10 flex flex-wrap items-center gap-6 border-t border-zinc-100 pt-6 text-xs font-medium text-[#6B7280]">
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FAD200]" />
              Weekly Staging Demos
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#0099D6]" />
              100% Code &amp; IP Ownership
            </div>
            <div className="flex items-center gap-2">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E03A2F]" />
              30–90 Days Free Support
            </div>
          </div>
        </div>

        {/* Right Visual: Clean Larger Hero Illustration */}
        <div className="flex items-center justify-center lg:col-span-6">
          <div className="w-full max-w-[580px]">
            <Image
              src="/assets/new/digital-innovation-at-work.png"
              alt="NodeX Systems Digital Innovation at Work"
              width={800}
              height={800}
              priority
              className="h-auto w-full rounded-3xl object-contain"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
