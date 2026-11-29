import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { Star } from "lucide-react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { Container } from "@/components/ui/Container";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { PageHero } from "@/components/ui/PageHero";
import { StatsStrip } from "@/components/ui/StatsStrip";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { CategoryIcon, projectCategories } from "@/components/projects/CategoryIcon";
import { ProjectCardDetailed } from "@/components/projects/ProjectCardDetailed";
import { ProjectFilter } from "@/components/projects/ProjectFilter";
import { TestimonialsPreview } from "@/components/testimonials/TestimonialsPreview";
import { featuredProject, projects } from "@/content/projects";
import { projectsPage } from "@/content/pages";

export const metadata: Metadata = pageMetadata({
  title: projectsPage.meta.title,
  description: projectsPage.meta.description,
  path: "/projects",
});

export default function ProjectsPage() {
  const featured = featuredProject;
  return (
    <>
      <BreadcrumbJsonLd items={[{ name: "Projects", path: "/projects" }]} />
      <PageHero {...projectsPage.hero} />

      <section aria-labelledby="all-projects-title" className="py-12 lg:py-16">
        <Container>
          <h2 id="all-projects-title" className="sr-only">
            {projectsPage.allLabel}
          </h2>
          <ProjectFilter
            groupLabel={projectsPage.filterLabel}
            allLabel={projectsPage.allLabel}
            categories={projectCategories.map((c) => ({
              value: c,
              label: c,
              icon: <CategoryIcon category={c} className="size-4" />,
            }))}
            items={projects.map((p) => ({
              key: p.slug,
              category: p.category,
              card: <ProjectCardDetailed project={p} detailsLabel={projectsPage.detailsLabel} />,
            }))}
          />
        </Container>
      </section>

      <section aria-labelledby="featured-title" className="py-6 lg:py-8" data-reveal>
        <Container>
          <div className="grid items-center gap-10 rounded-3xl bg-primary-50 p-8 sm:p-10 lg:grid-cols-2 lg:gap-14 lg:p-12">
            <div>
              <p className="inline-flex items-center gap-2 rounded-full bg-primary-100 px-3 py-1 text-sm font-semibold text-secondary-900">
                <Star aria-hidden="true" className="size-4 fill-brand text-brand" />
                {projectsPage.featured.eyebrow}
              </p>
              <h2 id="featured-title" className="mt-4 text-3xl font-extrabold tracking-tight text-secondary-900 sm:text-4xl">
                {featured.title}
              </h2>
              <p className="mt-1 font-semibold text-neutral-700">{featured.category}</p>
              <p className="mt-4 text-lg leading-relaxed text-neutral-700">{featured.description}</p>
              <ButtonLink href={`/projects/${featured.slug}`} variant="navy" className="mt-7">
                {projectsPage.featured.button}
              </ButtonLink>
            </div>
            <DeviceFrame src={featured.image.src} alt={featured.image.alt} withPhone />
          </div>
        </Container>
      </section>

      <StatsStrip heading={projectsPage.statsHeading} />
      <TestimonialsPreview eyebrow={projectsPage.testimonialsEyebrow} />
      <CtaBanner {...projectsPage.cta} />
    </>
  );
}
