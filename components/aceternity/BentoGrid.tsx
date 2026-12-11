import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export function BentoGrid({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-5 md:grid-cols-3",
        className
      )}
    >
      {children}
    </div>
  );
}

export function BentoGridItem({
  title,
  description,
  header,
  icon,
  className,
}: {
  title: string;
  description: string;
  header?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "group flex flex-col justify-between rounded-2xl border border-zinc-200/80 bg-white p-6 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-zinc-300 hover:shadow-lg",
        className
      )}
    >
      {header && <div className="mb-4">{header}</div>}
      <div>
        {icon && <div className="mb-3">{icon}</div>}
        <h3 className="text-base font-bold text-[#222222] transition-colors group-hover:text-[#E03A2F]">
          {title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-[#6B7280]">
          {description}
        </p>
      </div>
    </div>
  );
}
