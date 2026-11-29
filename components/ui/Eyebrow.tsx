import type { ReactNode } from "react";

// Small section labels from the mockups.

/** Green text between two short green lines ("— Our Services —"). */
export function EyebrowLines({
  children,
  as: Tag = "p",
  id,
  className = "",
}: {
  children: ReactNode;
  /** Use "h2" when the label is the section heading. */
  as?: "p" | "h2";
  id?: string;
  className?: string;
}) {
  return (
    <Tag id={id} className={`flex items-center justify-center gap-3 text-sm font-semibold text-accent-text sm:text-base ${className}`}>
      <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-brand sm:w-16" />
      {children}
      <span aria-hidden="true" className="h-0.5 w-10 rounded-full bg-brand sm:w-16" />
    </Tag>
  );
}

/** Pale green pill with a green dot ("• About Prasim Tech"). */
export function EyebrowPill({
  children,
  tone = "light",
  size = "md",
  className = "",
}: {
  children: ReactNode;
  /** "light" on white backgrounds, "panel" on primary-50 panels. */
  tone?: "light" | "panel";
  /** "lg" for page heroes. */
  size?: "md" | "lg";
  className?: string;
}) {
  const bg = tone === "panel" ? "bg-primary-100" : "bg-primary-50";
  const sizing = size === "lg" ? "px-4 py-1.5 text-sm sm:text-base xl:text-lg" : "px-3 py-1 text-xs sm:text-sm";
  return (
    <p
      className={`inline-flex items-center gap-2 rounded-full font-semibold text-secondary-900 ${sizing} ${bg} ${className}`}
    >
      <span aria-hidden="true" className="size-2 rounded-full bg-brand" />
      {children}
    </p>
  );
}
