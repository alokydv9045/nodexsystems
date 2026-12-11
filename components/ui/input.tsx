import * as React from "react";
import { cn } from "@/lib/utils";

export const Input = React.forwardRef<
  HTMLInputElement,
  React.InputHTMLAttributes<HTMLInputElement>
>(({ className, type = "text", ...props }, ref) => {
  return (
    <input
      ref={ref}
      type={type}
      className={cn(
        "flex w-full rounded-xl border border-zinc-200 bg-white px-4 py-2.5 text-sm text-[#222222] placeholder:text-zinc-400 outline-none transition focus:border-[#E03A2F] focus:ring-2 focus:ring-[#E03A2F]/15 disabled:cursor-not-allowed disabled:opacity-50",
        className
      )}
      {...props}
    />
  );
});
Input.displayName = "Input";
