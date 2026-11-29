import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";
import { site } from "@/content/site";

// Blog posts are Markdown files in content/blog/<slug>.md (see README).
// Files are read synchronously, which Cache Components treats as part of the
// static build, so every post is prerendered.
//
// Posts are written by the site owner and live in the repository, so their
// HTML is trusted and rendered as-is.

export type PostMeta = {
  slug: string;
  title: string;
  description: string;
  /** YYYY-MM-DD */
  date: string;
  /** YYYY-MM-DD, optional */
  updated?: string;
  category: string;
  tags: string[];
  author: string;
  cover?: { src: string; alt: string };
  /** Drafts are visible in `npm run dev` only. */
  draft: boolean;
  readingMinutes: number;
};

export type Post = PostMeta & { html: string };

const dir = path.join(process.cwd(), "content", "blog");
const showDrafts = process.env.NODE_ENV === "development";
const isoDate = /^\d{4}-\d{2}-\d{2}$/;

function fail(file: string, message: string): never {
  throw new Error(`content/blog/${file}: ${message}`);
}

function readPost(file: string): Post {
  const raw = fs.readFileSync(path.join(dir, file), "utf8");
  const { data, content } = matter(raw);
  const slug = file.replace(/\.md$/, "");

  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) fail(file, "file name must be lowercase-with-dashes.md");
  for (const field of ["title", "description", "date", "category"] as const) {
    if (typeof data[field] !== "string" && !(field === "date" && data[field] instanceof Date)) {
      fail(file, `missing "${field}" in the front matter`);
    }
  }
  // YAML turns unquoted dates into Date objects; keep them as YYYY-MM-DD strings.
  const toIso = (v: unknown) => (v instanceof Date ? v.toISOString().slice(0, 10) : (v as string | undefined));
  const date = toIso(data.date) as string;
  const updated = toIso(data.updated);
  if (!isoDate.test(date)) fail(file, `"date" must look like 2026-11-29`);
  if (updated && !isoDate.test(updated)) fail(file, `"updated" must look like 2026-11-29`);

  const words = content.trim().split(/\s+/).length;
  return {
    slug,
    title: data.title,
    description: data.description,
    date,
    updated,
    category: data.category,
    tags: Array.isArray(data.tags) ? data.tags.map(String) : [],
    author: typeof data.author === "string" ? data.author : site.founder,
    cover:
      data.cover && typeof data.cover === "object" && data.cover.src
        ? { src: String(data.cover.src), alt: String(data.cover.alt ?? "") }
        : undefined,
    draft: data.draft === true,
    readingMinutes: Math.max(1, Math.round(words / 200)),
    html: marked.parse(content, { async: false, gfm: true }),
  };
}

/** Published posts (plus drafts in development), newest first. */
export function getPosts(): Post[] {
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".md") && !f.startsWith("_"))
    .map(readPost)
    .filter((p) => showDrafts || !p.draft)
    .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0));
}

export function getPost(slug: string): Post | undefined {
  return getPosts().find((p) => p.slug === slug);
}

const months = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** "2026-11-29" → "29 November 2026" (string maths: no Date at render time). */
export function formatDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${months[m - 1]} ${y}`;
}
