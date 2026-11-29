import { Handshake, Rocket, ShieldCheck, Zap } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { EyebrowPill } from "@/components/ui/Eyebrow";
import { home } from "@/content/home";

const icons = { rocket: Rocket, handshake: Handshake, shield: ShieldCheck, zap: Zap } as const;

// Pale green panel. Text on primary-50 uses secondary-900 and neutral-700
// (neutral-600 fails there at 4.4:1).
export function WhyChoose() {
  const copy = home.why;
  return (
    <section aria-labelledby="why-title" className="py-6 lg:py-8" data-reveal>
      <Container>
        <div className="grid gap-8 rounded-3xl bg-primary-50 p-8 sm:p-10 lg:grid-cols-[1.2fr_4fr] lg:gap-0 lg:p-10">
          <div className="lg:pr-6">
            <EyebrowPill tone="panel">{copy.eyebrow}</EyebrowPill>
            <h2 id="why-title" className="mt-4 text-3xl font-bold tracking-[-0.01em] text-secondary-900">
              {copy.heading[0]}{" "}
              <br />
              {copy.heading[1]}
            </h2>
          </div>
          <ul className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-0">
            {copy.items.map((item) => {
              const Icon = icons[item.icon];
              return (
                <li
                  key={item.title}
                  className="flex flex-col items-center border-primary-200 px-4 text-center sm:px-6 lg:border-l"
                >
                  <Icon aria-hidden="true" className="size-11 fill-secondary-900 text-primary-50" strokeWidth={1.25} />
                  <h3 className="mt-3 text-base font-bold text-secondary-900">{item.title}</h3>
                  <p className="mt-1.5 text-sm leading-snug font-medium text-neutral-800">{item.text}</p>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </section>
  );
}
