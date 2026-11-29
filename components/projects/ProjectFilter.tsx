"use client";

import { useState, type ReactNode } from "react";

type Item = { key: string; category: string; card: ReactNode };

// Client-side category filter. The cards are rendered on the server and
// passed in, so filtering never reloads the page.
export function ProjectFilter({
  items,
  categories,
  allLabel,
  groupLabel,
  noun = ["project", "projects"],
  gridClassName = "sm:grid-cols-2 xl:grid-cols-4",
}: {
  items: Item[];
  categories: { value: string; label: string; icon: ReactNode }[];
  allLabel: string;
  groupLabel: string;
  /** Singular/plural for the screen-reader count, e.g. ["project", "projects"]. */
  noun?: [string, string];
  /** Grid columns class for the card list. */
  gridClassName?: string;
}) {
  const [active, setActive] = useState<string | null>(null);
  const visible = active ? items.filter((item) => item.category === active) : items;

  const chip = (value: string | null, label: string, icon?: ReactNode) => {
    const pressed = active === value;
    return (
      <button
        key={label}
        type="button"
        aria-pressed={pressed}
        onClick={() => setActive(value)}
        className={`inline-flex min-h-11 items-center gap-2 rounded-full border px-4 text-sm font-semibold shadow-sm transition-colors sm:min-h-12 sm:px-6 sm:text-base ${
          pressed
            ? "border-btn-navy bg-btn-navy text-on-btn-navy"
            : "border-neutral-200 bg-surface text-secondary-900 hover:border-secondary-900"
        }`}
      >
        {icon}
        {label}
      </button>
    );
  };

  return (
    <>
      {categories.length > 0 && (
        <div role="group" aria-label={groupLabel} className="flex flex-wrap justify-center gap-2 sm:gap-3">
          {chip(null, allLabel)}
          {categories.map((c) => chip(c.value, c.label, c.icon))}
        </div>
      )}
      <p role="status" className="sr-only">
        Showing {visible.length} {visible.length === 1 ? noun[0] : noun[1]}
      </p>
      <ul className={`mt-6 grid gap-5 ${gridClassName}`}>
        {visible.map((item) => (
          <li key={item.key}>{item.card}</li>
        ))}
      </ul>
    </>
  );
}
