import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { EyebrowLines } from "@/components/ui/Eyebrow";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { home } from "@/content/home";
import { projects } from "@/content/projects";

export function ProjectsPreview() {
  const copy = home.projects;
  return (
    <section aria-labelledby="projects-title" className="py-16 lg:py-20" data-reveal>
      <Container>
        <div className="grid items-end gap-5 lg:grid-cols-[1fr_auto_1fr]">
          <div className="hidden lg:block" />
          <div className="text-center">
            <EyebrowLines>{copy.eyebrow}</EyebrowLines>
            <h2 id="projects-title" className="mt-2 text-3xl font-extrabold tracking-tight text-secondary-900 sm:text-4xl">
              {copy.heading}
            </h2>
          </div>
          <div className="flex justify-center lg:justify-end">
            <ButtonLink href={copy.cta.href} variant="navy">
              {copy.cta.label}
            </ButtonLink>
          </div>
        </div>

        <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projects.slice(0, 4).map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
