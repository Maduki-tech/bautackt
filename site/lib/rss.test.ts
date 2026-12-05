import assert from "node:assert/strict";
import { describe, test } from "node:test";
import type { BlogPostSummary } from "./blog";
import { buildRssXml } from "./rss";

describe("buildRssXml", () => {
  test("builds valid RSS 2.0 XML with escaped characters and trailing-slash URLs", () => {
    const posts: BlogPostSummary[] = [
      {
        slug: "e-rechnung-2027",
        title: "E-Rechnung & GoBD: Pflicht <2027>",
        description: 'Was SHK-Betriebe "jetzt" wissen müssen.',
        date: "2026-03-15",
        updatedAt: "2026-03-15",
        category: "Rechtslage",
        draft: false,
        readingMinutes: 3,
        sources: [],
      },
    ];

    const xml = buildRssXml(posts, "https://bautackt.de/");

    assert.match(xml, /<\?xml version="1\.0" encoding="UTF-8"\?>/);
    assert.match(xml, /<link>https:\/\/bautackt\.de\/blog\/<\/link>/);
    assert.match(xml, /href="https:\/\/bautackt\.de\/blog\/rss\.xml\/"/);
    assert.match(xml, /<title>E-Rechnung &amp; GoBD: Pflicht &lt;2027&gt;<\/title>/);
    assert.match(xml, /<description>Was SHK-Betriebe &quot;jetzt&quot; wissen müssen\.<\/description>/);
    assert.match(xml, /<link>https:\/\/bautackt\.de\/blog\/e-rechnung-2027\/<\/link>/);
    assert.match(xml, /<category>Rechtslage<\/category>/);
    assert.match(xml, /<pubDate>Sun, 15 Mar 2026 00:00:00 GMT<\/pubDate>/);
  });

  test("returns a valid channel with no items when posts list is empty", () => {
    const xml = buildRssXml([], "https://bautackt.de");
    assert.match(xml, /<channel>/);
    assert.doesNotMatch(xml, /<item>/);
  });
});
