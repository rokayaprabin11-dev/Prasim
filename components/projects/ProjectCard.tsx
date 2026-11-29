import Link from "next/link";
import { BookOpen, ChartNoAxesColumnIncreasing, Globe, Smartphone, SquareArrowOutUpRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import type { Project, ProjectCategory } from "@/content/projects";

const categoryIcons: Record<ProjectCategory, typeof Globe> = {
  "Web Development": Globe,
  "Custom Software": BookOpen,
  "SEO & Digital Marketing": ChartNoAxesColumnIncreasing,
  "Mobile Apps": Smartphone,
};

// The whole card links to the case study; the live-site icon is a separate link.
export function ProjectCard({ project, headingLevel = "h3" }: { project: Project; headingLevel?: "h2" | "h3" }) {
  const Icon = categoryIcons[project.category];
  const Heading = headingLevel;
  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-surface shadow-sm transition-shadow hover:shadow-md">
      <SmartImage
        src={project.image.src}
        alt={project.image.alt}
        aspect="16 / 10"
        sizes="(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 items-start gap-3 p-5">
        <Icon aria-hidden="true" className="mt-0.5 size-6 shrink-0 text-secondary-900" strokeWidth={1.75} />
        <div className="min-w-0 flex-1">
          <Heading className="font-bold leading-snug text-secondary-900">
            <Link
              href={`/projects/${project.slug}`}
              className="after:absolute after:inset-0 after:content-[''] hover:underline hover:underline-offset-4"
            >
              {project.title}
            </Link>
          </Heading>
          <p className="mt-1 text-sm text-neutral-600">{project.category}</p>
        </div>
        {project.liveUrl && (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="relative z-10 -m-2.5 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-secondary-900 hover:bg-primary-50"
          >
            <SquareArrowOutUpRight aria-hidden="true" className="size-[18px]" />
            <span className="sr-only">Visit the {project.title} live site (opens in a new tab)</span>
          </a>
        )}
      </div>
    </article>
  );
}
