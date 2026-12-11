import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
  light?: boolean;
  className?: string;
}

export function SectionHeading({
  title,
  subtitle,
  actionLabel,
  actionHref,
  onActionClick,
  light = false,
  className,
}: SectionHeadingProps) {
  return (
    <div
      className={cn(
        "flex flex-col gap-4 md:flex-row md:items-end md:justify-between",
        className
      )}
    >
      <div className="max-w-2xl">
        <div className="flex items-start gap-3.5">
          <span
            aria-hidden="true"
            className="mt-1.5 h-8 w-1 shrink-0 rounded-full bg-[#E03A2F]"
          />
          <h2
            className={cn(
              "text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl",
              light ? "text-white" : "text-[#222222]"
            )}
          >
            {title}
          </h2>
        </div>
        {subtitle && (
          <p
            className={cn(
              "mt-3 pl-4 text-sm leading-relaxed sm:text-base",
              light ? "text-zinc-300" : "text-[#6B7280]"
            )}
          >
            {subtitle}
          </p>
        )}
      </div>

      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className={cn(
            "inline-flex w-fit items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all",
            light
              ? "bg-white text-[#222222] hover:bg-zinc-100"
              : "bg-[#222222] text-white shadow-sm ring-4 ring-zinc-100 hover:bg-[#E03A2F]"
          )}
        >
          {actionLabel}
          <ArrowRight className="h-4 w-4" />
        </Link>
      )}

      {actionLabel && !actionHref && onActionClick && (
        <button
          type="button"
          onClick={onActionClick}
          className={cn(
            "inline-flex w-fit items-center gap-2 rounded-lg px-5 py-2.5 text-sm font-semibold transition-all",
            light
              ? "bg-white text-[#222222] hover:bg-zinc-100"
              : "bg-[#222222] text-white shadow-sm ring-4 ring-zinc-100 hover:bg-[#E03A2F]"
          )}
        >
          {actionLabel}
          <ArrowRight className="h-4 w-4" />
        </button>
      )}
    </div>
  );
}
