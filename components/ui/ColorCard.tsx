import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import type { AccentColor } from "@/types";

interface ColorCardProps {
  color?: AccentColor;
  borderPosition?: "left" | "bottom";
  children: ReactNode;
  className?: string;
}

const leftBorderMap: Record<AccentColor, string> = {
  yellow: "border-l-4 border-l-[#FAD200]",
  red: "border-l-4 border-l-[#E03A2F]",
  blue: "border-l-4 border-l-[#0099D6]",
};

const bottomBorderMap: Record<AccentColor, string> = {
  yellow: "border-b-4 border-b-[#FAD200]",
  red: "border-b-4 border-b-[#E03A2F]",
  blue: "border-b-4 border-b-[#0099D6]",
};

export function ColorCard({
  color = "yellow",
  borderPosition = "left",
  children,
  className,
}: ColorCardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white p-6 shadow-[0_8px_30px_rgb(0,0,0,0.06)] ring-1 ring-zinc-100 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_14px_34px_rgb(0,0,0,0.1)]",
        borderPosition === "left" ? leftBorderMap[color] : bottomBorderMap[color],
        className
      )}
    >
      {children}
    </div>
  );
}
