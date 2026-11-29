"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Subtle fade/slide-in for sections marked with data-reveal.
// - Only sections that start below the fold are hidden first, so nothing
//   above the fold ever flashes.
// - Without JavaScript, or with prefers-reduced-motion, nothing is hidden.
// - Re-runs on navigation; Cache Components keeps visited pages mounted, so
//   already-shown sections are skipped.
export function RevealObserver() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          (entry.target as HTMLElement).dataset.revealState = "shown";
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const elements = document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal-state="shown"])');
    for (const el of elements) {
      if (el.getBoundingClientRect().top < window.innerHeight) {
        el.dataset.revealState = "shown";
      } else {
        el.dataset.revealState = "hidden";
        observer.observe(el);
      }
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
