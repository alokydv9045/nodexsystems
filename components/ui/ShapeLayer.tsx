import Image from "next/image";
import { cn } from "@/lib/utils";

interface ShapeLayerProps {
  src: string;
  width?: number;
  height?: number;
  className?: string;
}

export function ShapeLayer({
  src,
  width = 240,
  height = 240,
  className,
}: ShapeLayerProps) {
  return (
    <Image
      src={src}
      alt=""
      aria-hidden="true"
      width={width}
      height={height}
      className={cn("pointer-events-none select-none", className)}
    />
  );
}
