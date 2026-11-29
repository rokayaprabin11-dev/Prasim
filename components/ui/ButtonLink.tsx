import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { ArrowRight } from "lucide-react";

// Every button colour comes from the job-named tokens (CLAUDE.md section 3).
const variants = {
  /** Green pill: white text on primary-600 (4.6:1), hover 6.6:1. */
  primary: "bg-btn text-on-btn hover:bg-btn-hover",
  /** Navy pill: 16.2:1, hover 10.1:1. Light button with navy text in dark mode. */
  navy: "bg-btn-navy text-on-btn-navy hover:bg-btn-navy-hover",
  /** Outlined navy pill on page/surface. */
  outline: "border-2 border-secondary-900 text-secondary-900 hover:bg-secondary-50",
  /** White pill with fixed navy text, for the CTA banner. */
  white: "bg-white text-footer shadow-sm hover:bg-white/90 hover:shadow-md",
} as const;

export type ButtonVariant = keyof typeof variants;

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: ButtonVariant;
  icon?: ReactNode;
  /** Show a trailing arrow (default true). */
  arrow?: boolean;
  size?: "md" | "lg";
  className?: string;
};

export function ButtonLink({
  variant = "primary",
  icon,
  arrow = true,
  size = "md",
  className = "",
  children,
  ...props
}: Props) {
  const sizing = size === "lg" ? "min-h-12 px-7 text-base" : "min-h-11 px-6 text-sm";
  return (
    <Link
      className={`group inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors duration-200 ${sizing} ${variants[variant]} ${className}`}
      {...props}
    >
      {icon}
      <span>{children}</span>
      {arrow && (
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 motion-reduce:transition-none"
        />
      )}
    </Link>
  );
}
