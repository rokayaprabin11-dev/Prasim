import type { Metadata } from "next";
import { Suspense } from "react";
import { DetailSkeleton } from "@/components/ui/DetailSkeleton";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, SquareArrowOutUpRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { DeviceFrame } from "@/components/ui/DeviceFrame";
import { EyebrowPill } from "@/components/ui/Eyebrow";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { projects } from "@/content/projects";
import { caseStudy } from "@/content/pages";

// Every project in content/projects.ts is prerendered; any other slug hits notFound() below.
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

function getProject(slug: string) {
  return projects.find((p) => p.slug === slug);
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return pageMetadata({
    title: `${project.title}: ${project.category} Case Study`,
    description: project.seoDescription,
    path: `/projects/${project.slug}`,
  });
}

// Case study: challenge → what we built → result → stack → screenshots.
// Sections whose text isn't written yet (null in content/projects.ts) are hidden.
// The page reads `params`, so its content sits in <Suspense>: client navigations
// show the skeleton instantly while the slug resolves (Next 16 instant navigation).
export default function CaseStudyPage(props: PageProps<"/projects/[slug]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <CaseStudyPageContent params={props.params} />
    </Suspense>
  );
}

async function CaseStudyPageContent({ params }: { params: PageProps<"/projects/[slug]">["params"] }) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const others = projects.filter((p) => p.slug !== project.slug).slice(0, 3);
  const s = caseStudy.sections;

  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: caseStudy.breadcrumb, path: "/projects" },
          { name: project.title, path: `/projects/${project.slug}` },
        ]}
      />
      <section aria-labelledby="page-title" className="bg-linear-to-b from-primary-50 to-page py-10 lg:py-14">
        <Container>
          <nav aria-label="Breadcrumb">
            <ol className="flex flex-wrap items-center gap-1 text-sm text-neutral-700">
              <li>
                <Link href="/" className="underline underline-offset-4 hover:no-underline">
                  Home
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li>
                <Link href="/projects" className="underline underline-offset-4 hover:no-underline">
                  {caseStudy.breadcrumb}
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight className="size-4" />
              </li>
              <li aria-current="page" className="font-semibold text-secondary-900">
                {project.title}
              </li>
            </ol>
          </nav>

          <div className="mt-8 grid items-center gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <EyebrowPill tone="panel">{project.category}</EyebrowPill>
              <h1
                id="page-title"
                className="mt-4 text-4xl leading-[1.1] font-extrabold tracking-tight text-secondary-900 sm:text-5xl"
              >
                {project.title}
              </h1>
              <p className="mt-5 text-lg leading-relaxed text-neutral-700">{project.summary}</p>
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-7 inline-flex min-h-11 items-center gap-2 rounded-full bg-btn px-6 text-sm font-semibold text-on-btn transition-colors hover:bg-btn-hover"
                >
                  {caseStudy.visitLabel}
                  <SquareArrowOutUpRight aria-hidden="true" className="size-4" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              )}
            </div>
            <DeviceFrame src={project.image.src} alt={project.image.alt} withPhone priority />
          </div>
        </Container>
      </section>

      <section aria-label="Case study" className="py-8 lg:py-12">
        <Container className="grid gap-10 lg:grid-cols-[1fr_20rem] lg:gap-16">
          <div className="max-w-3xl space-y-10">
            {project.problem && (
              <div>
                <h2 className="text-2xl font-extrabold text-secondary-900">{s.problem}</h2>
                <p className="mt-3 text-lg leading-relaxed text-neutral-700">{project.problem}</p>
              </div>
            )}
            <div>
              <h2 className="text-2xl font-extrabold text-secondary-900">{s.built}</h2>
              <p className="mt-3 text-lg leading-relaxed text-neutral-700">{project.description}</p>
            </div>
            {project.result && (
              <div>
                <h2 className="text-2xl font-extrabold text-secondary-900">{s.result}</h2>
                <p className="mt-3 text-lg leading-relaxed text-neutral-700">{project.result}</p>
              </div>
            )}
          </div>

          <aside aria-label="Project details" className="h-fit rounded-2xl border border-neutral-200 bg-surface p-6 shadow-sm">
            <dl className="space-y-4">
              <div>
                <dt className="text-sm font-semibold text-neutral-700">Category</dt>
                <dd className="font-bold text-secondary-900">{project.category}</dd>
              </div>
              {project.stack && (
                <div>
                  <dt className="text-sm font-semibold text-neutral-700">{s.stack}</dt>
                  <dd>
                    <ul className="mt-2 flex flex-wrap gap-2">
                      {project.stack.map((tech) => (
                        <li key={tech} className="rounded-md bg-neutral-100 px-2.5 py-1 text-xs font-medium text-neutral-800">
                          {tech}
                        </li>
                      ))}
                    </ul>
                  </dd>
                </div>
              )}
              {project.liveUrl && (
                <div>
                  <dt className="text-sm font-semibold text-neutral-700">Live site</dt>
                  <dd>
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-semibold break-all text-accent-text underline underline-offset-4 hover:no-underline"
                    >
                      {project.liveUrl.replace(/^https?:\/\//, "")}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </aside>
        </Container>

        {project.screenshots && project.screenshots.length > 0 && (
          <Container className="mt-14">
            <h2 className="text-2xl font-extrabold text-secondary-900">{s.screenshots}</h2>
            <ul className="mt-6 grid gap-6 md:grid-cols-2">
              {project.screenshots.map((shot) => (
                <li key={shot.src}>
                  <DeviceFrame src={shot.src} alt={shot.alt} />
                </li>
              ))}
            </ul>
          </Container>
        )}
      </section>

      <section aria-labelledby="more-title" className="py-10" data-reveal>
        <Container>
          <h2 id="more-title" className="text-2xl font-extrabold text-secondary-900">
            {caseStudy.moreHeading}
          </h2>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {others.map((p) => (
              <li key={p.slug}>
                <ProjectCard project={p} />
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <CtaBanner {...caseStudy.cta} />
    </>
  );
}
