import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ServicesOverview } from "@/components/home/ServicesOverview";
import { AboutPreview } from "@/components/home/AboutPreview";
import { WhyChoose } from "@/components/home/WhyChoose";
import { ProjectsPreview } from "@/components/home/ProjectsPreview";
import { TestimonialsPreview } from "@/components/testimonials/TestimonialsPreview";
import { CtaBanner } from "@/components/layout/CtaBanner";
import { LatestPosts } from "@/components/home/LatestPosts";
import { home } from "@/content/home";
import { pageMetadata } from "@/lib/metadata";
import { OrganizationJsonLd } from "@/components/seo/JsonLd";

export const metadata: Metadata = pageMetadata({
  title: home.meta.title,
  description: home.meta.description,
  path: "/",
  absoluteTitle: true,
});

export default function HomePage() {
  return (
    <>
      <OrganizationJsonLd />
      <Hero />
      <ServicesOverview />
      <AboutPreview />
      <WhyChoose />
      <ProjectsPreview />
      <TestimonialsPreview eyebrow={home.testimonials.eyebrow} />
      <LatestPosts />
      <CtaBanner {...home.cta} />
    </>
  );
}
