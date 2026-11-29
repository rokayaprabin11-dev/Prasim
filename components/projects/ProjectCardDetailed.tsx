import Link from "next/link";
import { ArrowRight, SquareArrowOutUpRight } from "lucide-react";
import { SmartImage } from "@/components/ui/SmartImage";
import { CategoryIcon } from "@/components/projects/CategoryIcon";
import type { Project } from "@/content/projects";

// Projects page card: image, title, summary, stack tags and "View Details".
export function ProjectCardDetailed({ project, detailsLabel }: { project: Project; detailsLabel: string }) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-neutral-200 bg-surface shadow-sm transition-shadow hover:shadow-md">
      <SmartImage
        src={project.image.src}
        alt={project.image.alt}
        aspect="16 / 8"
        sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
      />
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-3">
          <CategoryIcon category={project.category} className="mt-0.5 size-6 shrink-0 text-secondary-900" strokeWidth={2.25} />
          <div className="min-w-0 flex-1">
            <h3 className="text-lg font-bold leading-snug text-secondary-900">{project.title}</h3>
            <p className="text-sm text-neutral-600">{project.category}</p>
          </div>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="-m-2.5 inline-flex size-11 shrink-0 items-center justify-center rounded-full text-secondary-900 hover:bg-primary-50"
            >
              <SquareArrowOutUpRight aria-hidden="true" className="size-[18px]" />
              <span className="sr-only">Visit the {project.title} live site (opens in a new tab)</span>
            </a>
          )}
        </div>
        <p className="mt-2.5 leading-snug font-medium text-neutral-800">{project.summary}</p>
        {project.stack && (
          <ul aria-label="Technology" className="mt-3 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <li key={tech} className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-800">
                {tech}
              </li>
            ))}
          </ul>
        )}
        <Link
          href={`/projects/${project.slug}`}
          className="mt-auto inline-flex min-h-11 items-center gap-1.5 self-start pt-2 text-sm font-semibold text-accent-text underline underline-offset-4 hover:no-underline"
        >
          {detailsLabel}
          <span className="sr-only">: {project.title}</span>
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </div>
    </article>
  );
}
