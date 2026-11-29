import { ChartNoAxesColumnIncreasing, CodeXml, Globe, Laptop, Search, Settings, Smartphone } from "lucide-react";
import type { LucideProps } from "lucide-react";
import type { ServiceIconName } from "@/content/services";

// Two icon sets from the mockups: "card" (Home service cards) and "menu"
// (header dropdown, hero floating cards).
const card = { web: Laptop, seo: ChartNoAxesColumnIncreasing, software: Settings, mobile: Smartphone };
const menu = { web: Globe, seo: Search, software: CodeXml, mobile: Smartphone };

export function ServiceIcon({
  name,
  set = "card",
  ...props
}: { name: ServiceIconName; set?: "card" | "menu" } & LucideProps) {
  const Icon = (set === "card" ? card : menu)[name];
  return <Icon aria-hidden="true" {...props} />;
}
