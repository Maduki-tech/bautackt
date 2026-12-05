import type { MetadataRoute } from "next";
import { getAllPosts, parseIsoDateToUtc } from "../lib/blog";
import { SITE_URL } from "../lib/config";

export default function sitemap(): MetadataRoute.Sitemap {
  const posts = getAllPosts({ includeDrafts: false });

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${SITE_URL}/demo/`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${SITE_URL}/blog/`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/impressum/`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${SITE_URL}/datenschutz/`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const postRoutes: MetadataRoute.Sitemap = posts.map((post) => ({
    url: `${SITE_URL}/blog/${post.slug}/`,
    lastModified: parseIsoDateToUtc(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...postRoutes];
}
