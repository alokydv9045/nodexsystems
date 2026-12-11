import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PackIcon } from "@/components/ui/PackIcon";
import { buildPageMetadata } from "@/lib/seo";

export const metadata: Metadata = buildPageMetadata({
  title: "Thank You — Inquiry Received",
  description:
    "Thank you for contacting NodeX Systems. Our engineering team will respond within 24–48 hours.",
  path: "/thank-you",
  noIndex: true,
});

export default function ThankYouPage() {
  return (
    <section className="flex min-h-[65vh] items-center justify-center bg-zinc-50/70 px-4 py-16">
      <div className="w-full max-w-xl rounded-3xl bg-white p-8 text-center shadow-xl ring-1 ring-zinc-100 sm:p-12">
        <PackIcon name="check" size={56} variant="tile" className="mx-auto rounded-2xl" />
        <h1 className="mt-5 text-3xl font-extrabold text-[#222222]">
          Thank You! Request Received
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#6B7280] sm:text-base">
          Our engineering desk has received your project details. We will review your requirements and reply within 24–48 hours with scope, timeline, and next steps.
        </p>

        <div className="mt-6 rounded-2xl bg-zinc-50 p-4 text-left text-xs text-[#6B7280]">
          <p className="font-bold text-[#222222]">What happens next?</p>
          <ul className="mt-2 space-y-1.5">
            <li>1. Senior engineer reviews your modules &amp; target timeline.</li>
            <li>2. We send a preliminary estimate or 15-min discovery call link.</li>
            <li>3. Official emails come only from systemsnodex@gmail.com.</li>
          </ul>
        </div>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-xl bg-[#222222] px-6 py-3 text-sm font-bold text-white hover:bg-[#E03A2F]"
          >
            Back to Home
          </Link>
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 px-6 py-3 text-sm font-bold text-[#222222] hover:bg-zinc-50"
          >
            Explore Case Studies
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
