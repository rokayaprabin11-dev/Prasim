import { Container } from "@/components/ui/Container";
import { site } from "@/content/site";

// Reads content/site.ts → stats. Hidden while the list is empty.
// TODO(Prabin): add real numbers in content/site.ts (never invented ones).
export function StatsStrip({ heading }: { heading?: string }) {
  if (site.stats.length === 0) return null;

  return (
    <section aria-label={heading ?? "Prasim Tech in numbers"} className="py-8">
      <Container>
        {heading && <h2 className="mb-5 text-center text-xl font-extrabold text-secondary-900">{heading}</h2>}
        <dl className="grid grid-cols-2 gap-6 rounded-3xl bg-primary-50 p-8 lg:grid-cols-4">
          {site.stats.map((stat) => (
            <div key={stat.label} className="flex flex-col text-center">
              <dt className="text-sm text-neutral-700">{stat.label}</dt>
              <dd className="order-first text-3xl font-extrabold text-secondary-900">{stat.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
