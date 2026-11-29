import { BookOpen, ChartNoAxesColumnIncreasing, Globe, Smartphone } from "lucide-react";
import type { LucideProps } from "lucide-react";
import type { ProjectCategory } from "@/content/projects";

const icons = {
  "Web Development": Globe,
  "Custom Software": BookOpen,
  "SEO & Digital Marketing": ChartNoAxesColumnIncreasing,
  "Mobile Apps": Smartphone,
} satisfies Record<ProjectCategory, unknown>;

export const projectCategories = Object.keys(icons) as ProjectCategory[];

export function CategoryIcon({ category, ...props }: { category: ProjectCategory } & LucideProps) {
  const Icon = icons[category];
  return <Icon aria-hidden="true" strokeWidth={1.75} {...props} />;
}
