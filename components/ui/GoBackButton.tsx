"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

// "Go Back" on the 404 page. Falls back to Home when there is no history
// (e.g. the visitor opened a broken link in a new tab).
export function GoBackButton({ label }: { label: string }) {
  const router = useRouter();
  return (
    <button
      type="button"
      onClick={() => (window.history.length > 1 ? router.back() : router.push("/"))}
      className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-2 border-secondary-900 px-7 text-base font-semibold text-secondary-900 transition-colors hover:bg-secondary-50"
    >
      <ArrowLeft aria-hidden="true" className="size-5" />
      {label}
    </button>
  );
}
