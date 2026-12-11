import Link from "next/link";
import { cn } from "@/lib/utils";

interface NodeXLogoProps {
  dark?: boolean;
  showTagline?: boolean;
  className?: string;
}

export function NodeXLogo({
  dark = false,
  showTagline = true,
  className,
}: NodeXLogoProps) {
  return (
    <Link
      href="/"
      className={cn("inline-flex items-center gap-2.5 group", className)}
      aria-label="NodeX Systems Home"
    >
      <svg
        width="38"
        height="38"
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-105"
      >
        <rect
          width="40"
          height="40"
          rx="10"
          fill={dark ? "#FFFFFF" : "#222222"}
        />
        <path
          d="M12 12L28 28M28 12L12 28"
          stroke={dark ? "#222222" : "#FFFFFF"}
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <circle cx="12" cy="12" r="3.2" fill="#E03A2F" />
        <circle cx="28" cy="12" r="3.2" fill="#FAD200" />
        <circle cx="12" cy="28" r="3.2" fill="#0099D6" />
        <circle cx="28" cy="28" r="3.2" fill="#E03A2F" />
      </svg>
      <div className="flex flex-col leading-none">
        <span
          className={cn(
            "text-lg font-extrabold tracking-tight sm:text-xl",
            dark ? "text-white" : "text-[#222222]"
          )}
        >
          Node<span className="text-[#E03A2F]">X</span>{" "}
          <span className="font-semibold">Systems</span>
        </span>
        {showTagline && (
          <span
            className={cn(
              "mt-0.5 text-[10px] font-medium tracking-wide",
              dark ? "text-zinc-400" : "text-[#6B7280]"
            )}
          >
            Engineering Next-Gen Solutions
          </span>
        )}
      </div>
    </Link>
  );
}
