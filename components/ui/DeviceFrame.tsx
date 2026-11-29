import { SmartImage } from "@/components/ui/SmartImage";

// CSS laptop (and optional phone) frame around a real screenshot
// (CLAUDE.md section 5: built in code, not as an image file).
export function DeviceFrame({
  src,
  alt,
  withPhone = false,
  priority = false,
  className = "",
}: {
  src: string;
  alt: string;
  withPhone?: boolean;
  /** Set on the page's main (LCP) image. */
  priority?: boolean;
  className?: string;
}) {
  return (
    <div className={`relative ${className}`}>
      <div className="mx-auto w-[88%]">
        {/* screen */}
        <div className="rounded-t-xl border-[10px] border-b-[14px] border-neutral-900 bg-neutral-900 shadow-xl">
          <SmartImage src={src} alt={alt} aspect="16 / 10" sizes="(min-width: 1024px) 520px, 90vw" priority={priority} className="rounded-sm" />
        </div>
      </div>
      {/* base */}
      <div aria-hidden="true" className="mx-auto h-3 w-full rounded-b-2xl bg-linear-to-b from-neutral-300 to-neutral-400" />
      <div aria-hidden="true" className="mx-auto h-1.5 w-1/5 rounded-b-lg bg-neutral-400" />

      {withPhone && (
        <div aria-hidden="true" className="absolute right-0 bottom-0 w-[22%] rounded-[1.1rem] border-[5px] border-neutral-900 bg-neutral-900 shadow-xl">
          <SmartImage src={src} alt="" aspect="9 / 19" sizes="140px" className="rounded-[0.8rem]" imageClassName="object-left-top" />
        </div>
      )}
    </div>
  );
}
