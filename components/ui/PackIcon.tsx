import Image from "next/image";
import { packIcon, type IconVariant, type PackTheme } from "@/lib/assets";
import { cn } from "@/lib/utils";

interface PackIconProps {
  name: string;
  alt?: string;
  size?: number;
  variant?: IconVariant;
  theme?: PackTheme;
  className?: string;
}

export function PackIcon({
  name,
  alt = "",
  size = 24,
  variant = "tile",
  theme = "coral",
  className,
}: PackIconProps) {
  return (
    <Image
      src={packIcon(name, variant, theme)}
      alt={alt}
      width={size}
      height={size}
      aria-hidden={alt === "" ? true : undefined}
      className={cn("shrink-0 object-contain", className)}
    />
  );
}
