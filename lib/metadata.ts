import type { Metadata } from "next";
import { site } from "@/content/site";

export const TITLE_MAX = 60;

// One place for per-page title, description, canonical URL, Open Graph and
// Twitter tags. Next doesn't derive og:title from title, and a page's
// openGraph object replaces the layout's, so every page builds the full set.
// The og:image comes from app/opengraph-image.tsx automatically.
export function pageMetadata({
  title,
  description,
  path,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  /** Use the title as-is instead of "Title | Prasim Tech". */
  absoluteTitle?: boolean;
}): Metadata {
  // Keep <title> within 60 characters: the " | Prasim Tech" suffix is only
  // added when it fits (absoluteTitle = use the title exactly as given).
  const suffixed = `${title} | ${site.name}`;
  const useAbsolute = absoluteTitle || suffixed.length > TITLE_MAX;
  const fullTitle = useAbsolute ? title : suffixed;
  return {
    title: useAbsolute ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: site.name,
      locale: "en_US",
      url: path,
      title: fullTitle,
      description,
    },
    twitter: { card: "summary_large_image", title: fullTitle, description },
  };
}
