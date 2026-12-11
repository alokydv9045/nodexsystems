import { cn } from "@/lib/utils";

interface BackgroundGridProps {
  dark?: boolean;
  className?: string;
}

export function BackgroundGrid({ dark = true, className }: BackgroundGridProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden",
        className
      )}
    >
      <div
        className="h-full w-full"
        style={{
          backgroundImage: dark
            ? "radial-gradient(rgba(255,255,255,0.14) 1px, transparent 1px)"
            : "radial-gradient(rgba(34,34,34,0.10) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage:
            "radial-gradient(ellipse 70% 70% at 50% 45%, black 35%, transparent 100%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 70% 70% at 50% 45%, black 35%, transparent 100%)",
        }}
      />
    </div>
  );
}
