import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl text-sm font-bold transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E03A2F] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        default: "bg-[#222222] text-white shadow-sm hover:bg-[#E03A2F]",
        destructive: "bg-[#E03A2F] text-white shadow-sm hover:bg-[#c83026]",
        yellow: "bg-[#FAD200] text-[#222222] shadow-sm hover:bg-yellow-300",
        outline:
          "border border-zinc-200 bg-white text-[#222222] hover:border-[#222222] hover:bg-zinc-50",
        ghost: "text-[#222222] hover:bg-zinc-100",
      },
      size: {
        default: "px-5 py-2.5",
        sm: "rounded-lg px-3.5 py-2 text-xs",
        lg: "px-7 py-3.5 text-sm",
        icon: "h-10 w-10",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <Comp
        ref={ref}
        className={cn(buttonVariants({ variant, size, className }))}
        {...props}
      />
    );
  }
);
Button.displayName = "Button";

export { buttonVariants };
