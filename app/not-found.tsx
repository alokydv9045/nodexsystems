import Link from "next/link";
import { PackIcon } from "@/components/ui/PackIcon";

export default function NotFound() {
  return (
    <section className="flex min-h-[60vh] flex-col items-center justify-center px-4 py-20 text-center">
      <PackIcon name="info" size={52} variant="tile" className="mb-4 rounded-2xl" />
      <span className="rounded-full bg-red-50 px-4 py-1 text-xs font-extrabold text-[#E03A2F]">
        404 — Page Not Found
      </span>
      <h1 className="mt-4 text-3xl font-extrabold text-[#222222] sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-3 max-w-md text-sm text-[#6B7280]">
        The link may have moved or been updated. Explore our services or return to the NodeX Systems homepage.
      </p>
      <div className="mt-7 flex flex-wrap justify-center gap-3">
        <Link
          href="/"
          className="rounded-xl bg-[#222222] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#E03A2F]"
        >
          Back to Home
        </Link>
        <Link
          href="/estimate-project"
          className="rounded-xl border border-zinc-200 px-6 py-3 text-sm font-bold text-[#222222] hover:bg-zinc-50"
        >
          Estimate Project
        </Link>
      </div>
    </section>
  );
}
