import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { Marked } from "marked";
import {
  BLOG_CATEGORIES,
  type BlogCategory,
  type BlogPost,
  type BlogPostSummary,
  type BlogSource,
} from "./blog-types";

export { BLOG_CATEGORIES, type BlogCategory, type BlogPost, type BlogPostSummary, type BlogSource };

export interface BlogOptions {
  contentDir?: string;
  includeDrafts?: boolean;
}

const DEFAULT_CONTENT_DIR = path.join(process.cwd(), "content", "blog");

function defaultIncludeDrafts(): boolean {
  return process.env.NODE_ENV !== "production";
}

function parseIsoDate(value: unknown, field: string, slug: string): string {
  if (value instanceof Date && !Number.isNaN(value.getTime())) {
    return value.toISOString().slice(0, 10);
  }
  if (typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value.trim())) {
    return value.trim();
  }
  throw new Error(`Blog post "${slug}" has invalid or missing "${field}" (expected YYYY-MM-DD).`);
}

function parseRequiredString(value: unknown, field: string, slug: string): string {
  if (typeof value !== "string" || value.trim().length === 0) {
    throw new Error(`Blog post "${slug}" is missing required "${field}".`);
  }
  return value.trim();
}

function parseCategory(value: unknown, slug: string): BlogCategory {
  if (typeof value === "string" && (BLOG_CATEGORIES as readonly string[]).includes(value)) {
    return value as BlogCategory;
  }
  throw new Error(
    `Blog post "${slug}" has invalid "category": ${String(value)}. Allowed: ${BLOG_CATEGORIES.join(", ")}.`,
  );
}

function parseSources(value: unknown, slug: string): BlogSource[] {
  if (value === undefined || value === null) return [];
  if (!Array.isArray(value)) {
    throw new Error(`Blog post "${slug}" has invalid "sources" (expected list).`);
  }
  return value.map((item, idx) => {
    if (!item || typeof item !== "object") {
      throw new Error(`Blog post "${slug}" source #${idx + 1} must have title and url.`);
    }
    const record = item as Record<string, unknown>;
    return {
      title: parseRequiredString(record.title, `sources[${idx}].title`, slug),
      url: parseRequiredString(record.url, `sources[${idx}].url`, slug),
    };
  });
}

function parseOptionalBoolean(value: unknown, field: string, slug: string): boolean {
  if (value === undefined || value === null) return false;
  if (typeof value === "boolean") return value;
  throw new Error(`Blog post "${slug}" has invalid "${field}" (expected boolean).`);
}

function estimateReadingMinutes(markdown: string): number {
  const words = markdown.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(words / 200));
}

const markdownRenderer = new Marked({ gfm: true, breaks: false });

export function renderPostHtml(markdown: string): string {
  return markdownRenderer.parse(markdown, { async: false });
}

function readPostFile(filePath: string, slug: string): { summary: BlogPostSummary; markdown: string } {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const date = parseIsoDate(data.date, "date", slug);
  const updatedAt = data.updated ? parseIsoDate(data.updated, "updated", slug) : date;
  return {
    summary: {
      slug,
      title: parseRequiredString(data.title, "title", slug),
      description: parseRequiredString(data.description, "description", slug),
      date,
      updatedAt,
      category: parseCategory(data.category, slug),
      draft: parseOptionalBoolean(data.draft, "draft", slug),
      readingMinutes: estimateReadingMinutes(content),
      sources: parseSources(data.sources, slug),
    },
    markdown: content,
  };
}

export function getAllPosts(options: BlogOptions = {}): BlogPostSummary[] {
  const contentDir = options.contentDir ?? DEFAULT_CONTENT_DIR;
  const includeDrafts = options.includeDrafts ?? defaultIncludeDrafts();
  if (!fs.existsSync(/*turbopackIgnore: true*/ contentDir)) return [];

  return fs
    .readdirSync(/*turbopackIgnore: true*/ contentDir)
    .filter((file) => file.endsWith(".md"))
    .map((file) => readPostFile(path.join(/*turbopackIgnore: true*/ contentDir, file), file.replace(/\.md$/, "")).summary)
    .filter((post) => includeDrafts || !post.draft)
    .sort((a, b) => b.date.localeCompare(a.date));
}

export function getPostBySlug(slug: string, options: BlogOptions = {}): BlogPost | null {
  if (!/^[a-z0-9-]+$/i.test(slug)) return null;
  const contentDir = options.contentDir ?? DEFAULT_CONTENT_DIR;
  const includeDrafts = options.includeDrafts ?? defaultIncludeDrafts();
  const filePath = path.join(/*turbopackIgnore: true*/ contentDir, `${slug}.md`);
  if (!fs.existsSync(/*turbopackIgnore: true*/ filePath)) return null;

  const { summary, markdown } = readPostFile(filePath, slug);
  if (!includeDrafts && summary.draft) return null;

  return {
    ...summary,
    markdown,
    html: renderPostHtml(markdown),
  };
}

export function parseIsoDateToUtc(isoDate: string): Date {
  const [year, month, day] = isoDate.split("-").map(Number);
  return new Date(Date.UTC(year, month - 1, day));
}

export function formatGermanDate(isoDate: string): string {
  return new Intl.DateTimeFormat("de-DE", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parseIsoDateToUtc(isoDate));
}
