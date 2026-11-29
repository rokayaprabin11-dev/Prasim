// Fallback for detail pages (blog posts, case studies) while their URL params
// resolve on a client navigation. Shaped like the real header so nothing jumps.
export function DetailSkeleton() {
  return (
    <div aria-busy="true" aria-label="Loading" className="min-h-[70vh] bg-linear-to-b from-primary-50 to-page">
      <div className="mx-auto max-w-3xl animate-pulse px-4 pt-10 motion-reduce:animate-none sm:px-6">
        <div className="h-4 w-48 rounded bg-primary-100" />
        <div className="mt-10 h-7 w-32 rounded-full bg-primary-100" />
        <div className="mt-5 h-12 w-full rounded-lg bg-primary-100" />
        <div className="mt-3 h-12 w-2/3 rounded-lg bg-primary-100" />
        <div className="mt-6 h-5 w-full rounded bg-neutral-100" />
        <div className="mt-2 h-5 w-5/6 rounded bg-neutral-100" />
      </div>
    </div>
  );
}
