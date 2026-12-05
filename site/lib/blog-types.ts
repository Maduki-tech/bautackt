export const BLOG_CATEGORIES = ["Projekt", "Rechtslage", "Praxis"] as const;
export type BlogCategory = (typeof BLOG_CATEGORIES)[number];

export interface BlogSource {
  title: string;
  url: string;
}

export interface BlogHeading {
  id: string;
  text: string;
}

export interface BlogPostSummary {
  slug: string;
  title: string;
  description: string;
  date: string;
  updatedAt: string;
  category: BlogCategory;
  draft: boolean;
  readingMinutes: number;
  sources: BlogSource[];
}

export interface BlogPost extends BlogPostSummary {
  markdown: string;
  html: string;
  headings: BlogHeading[];
}
