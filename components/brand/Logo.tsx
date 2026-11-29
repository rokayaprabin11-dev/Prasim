import Link from "next/link";
import { LogoMark } from "./LogoMark";
import { site } from "@/content/site";

type Props = {
  /** White wordmark for the navy footer. */
  inverse?: boolean;
  className?: string;
  /** Called when the link is clicked (used to close the mobile menu). */
  onNavigate?: () => void;
};

// Mark + live-text wordmark. "Tech" uses the logo green: logotypes are exempt
// from WCAG text contrast, and it is 5.4:1 on the navy footer anyway.
export function Logo({ inverse = false, className = "", onNavigate }: Props) {
  return (
    <Link
      href="/"
      onNavigate={onNavigate}
      className={`inline-flex items-center gap-2.5 ${className}`}
    >
      <LogoMark inverse={inverse} className="h-11 w-auto shrink-0 sm:h-12 xl:h-14" />
      <span className="flex flex-col leading-none">
        <span className="text-[1.45rem] font-extrabold tracking-tight sm:text-[1.6rem] xl:text-[1.9rem]">
          <span className={inverse ? "text-white" : "text-secondary-900"}>Prasim</span>{" "}
          <span className="text-brand">Tech</span>
          <span className="sr-only"> home</span>
        </span>
        <span
          aria-hidden="true"
          className={`mt-1 text-[0.7rem] font-semibold tracking-wide xl:text-[0.8rem] ${
            inverse ? "text-white" : "hidden text-secondary-900 sm:block"
          }`}
        >
          {site.taglineParts.join(" • ")}
        </span>
      </span>
    </Link>
  );
}
