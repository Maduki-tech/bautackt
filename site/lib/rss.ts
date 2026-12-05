import { parseIsoDateToUtc, type BlogPostSummary } from "./blog";

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

export function buildRssXml(posts: BlogPostSummary[], siteUrl: string): string {
  const baseUrl = siteUrl.replace(/\/+$/, "");
  const blogUrl = `${baseUrl}/blog/`;
  const feedUrl = `${baseUrl}/blog/rss.xml/`;

  const items = posts
    .map((post) => {
      const link = `${baseUrl}/blog/${post.slug}/`;
      return [
        "    <item>",
        `      <title>${escapeXml(post.title)}</title>`,
        `      <link>${escapeXml(link)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(link)}</guid>`,
        `      <description>${escapeXml(post.description)}</description>`,
        `      <category>${escapeXml(post.category)}</category>`,
        `      <pubDate>${parseIsoDateToUtc(post.date).toUTCString()}</pubDate>`,
        "    </item>",
      ].join("\n");
    })
    .join("\n");

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">',
    "  <channel>",
    "    <title>Bautackt Blog</title>",
    `    <link>${escapeXml(blogUrl)}</link>`,
    `    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />`,
    "    <description>Projektstand, Rechtslage zu E-Rechnung und GoBD sowie Praxis aus dem SHK-Handwerk.</description>",
    "    <language>de-DE</language>",
    ...(items ? [items] : []),
    "  </channel>",
    "</rss>",
    "",
  ].join("\n");
}
