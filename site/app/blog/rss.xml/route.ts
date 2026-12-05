import { getAllPosts } from "../../../lib/blog";
import { SITE_URL } from "../../../lib/config";
import { buildRssXml } from "../../../lib/rss";

export const dynamic = "force-static";

export function GET() {
  const posts = getAllPosts({ includeDrafts: false });
  const xml = buildRssXml(posts, SITE_URL);
  return new Response(xml, {
    headers: {
      "Content-Type": "application/rss+xml; charset=utf-8",
    },
  });
}
