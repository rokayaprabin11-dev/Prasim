import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/metadata";
import { BreadcrumbJsonLd } from "@/components/seo/JsonLd";
import { DetailSkeleton } from "@/components/ui/DetailSkeleton";
import { BlogListing } from "@/components/blog/BlogListing";
import { blogPage } from "@/content/pages";
import { getPageCount } from "@/lib/blog";

// /blog/page/2, /blog/page/3 … (page 1 is /blog). Cache Components needs at
// least one param, so with a single page a placeholder is generated (404).
export function generateStaticParams() {
  const total = getPageCount();
  return total > 1 ? Array.from({ length: total - 1 }, (_, i) => ({ page: String(i + 2) })) : [{ page: "__none__" }];
}

export async function generateMetadata({ params }: PageProps<"/blog/page/[page]">): Promise<Metadata> {
  const { page } = await params;
  return pageMetadata({
    title: `${blogPage.meta.title} (${blogPage.pagination.page} ${page})`,
    description: blogPage.meta.description,
    path: `/blog/page/${page}`,
  });
}

export default function BlogPaged(props: PageProps<"/blog/page/[page]">) {
  return (
    <Suspense fallback={<DetailSkeleton />}>
      <BlogPagedContent params={props.params} />
    </Suspense>
  );
}

async function BlogPagedContent({ params }: { params: PageProps<"/blog/page/[page]">["params"] }) {
  const { page } = await params;
  const n = Number(page);
  if (!/^\d+$/.test(page) || n < 2) notFound();
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Blog", path: "/blog" },
          { name: `${blogPage.pagination.page} ${n}`, path: `/blog/page/${n}` },
        ]}
      />
      <BlogListing page={n} />
    </>
  );
}
