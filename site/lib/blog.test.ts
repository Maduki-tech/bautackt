import assert from "node:assert/strict";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { afterEach, describe, test } from "node:test";
import { getAllPosts, getPostBySlug, renderPostHtml } from "./blog";

const tempDirs: string[] = [];

function makeBlogDir(files: Record<string, string>): string {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), "bautackt-blog-"));
  tempDirs.push(dir);
  for (const [name, content] of Object.entries(files)) {
    fs.writeFileSync(path.join(dir, name), content, "utf8");
  }
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    const dir = tempDirs.pop();
    if (dir) fs.rmSync(dir, { recursive: true, force: true });
  }
});

describe("getAllPosts", () => {
  test("returns published posts sorted newest-first and hides drafts by default", () => {
    const dir = makeBlogDir({
      "older.md": `---
title: Erster Beitrag
description: Kurzbeschreibung eins
date: "2026-01-10"
category: Projekt
---
Hallo Welt.`,
      "newer.md": `---
title: Zweiter Beitrag
description: Kurzbeschreibung zwei
date: "2026-03-15"
category: Rechtslage
---
Neue Gesetzeslage.`,
      "secret.md": `---
title: Entwurf
description: Noch nicht fertig
date: "2026-04-01"
category: Praxis
draft: true
---
Entwurfstext.`,
    });

    const posts = getAllPosts({ contentDir: dir, includeDrafts: false });

    assert.deepEqual(
      posts.map((p) => p.slug),
      ["newer", "older"],
    );
    assert.equal(posts[0]?.title, "Zweiter Beitrag");
    assert.equal(posts[0]?.category, "Rechtslage");
  });

  test("includes drafts when includeDrafts is true", () => {
    const dir = makeBlogDir({
      "draft-post.md": `---
title: Entwurf
description: Beschreibung
date: "2026-04-01"
category: Praxis
draft: true
---
Text.`,
    });

    const posts = getAllPosts({ contentDir: dir, includeDrafts: true });

    assert.equal(posts.length, 1);
    assert.equal(posts[0]?.draft, true);
  });

  test("rejects unknown categories and missing required fields", () => {
    const badCategoryDir = makeBlogDir({
      "bad.md": `---
title: Falsch
description: Beschreibung
date: "2026-04-01"
category: Marketing
---
Text.`,
    });

    assert.throws(() => getAllPosts({ contentDir: badCategoryDir, includeDrafts: true }), /category/i);

    const missingTitleDir = makeBlogDir({
      "missing.md": `---
description: Beschreibung
date: "2026-04-01"
category: Projekt
---
Text.`,
    });

    assert.throws(() => getAllPosts({ contentDir: missingTitleDir, includeDrafts: true }), /title/i);

    const badDraftDir = makeBlogDir({
      "bad-draft.md": `---
title: Falscher Entwurf
description: Beschreibung
date: "2026-04-01"
category: Projekt
draft: "false"
---
Text.`,
    });

    assert.throws(() => getAllPosts({ contentDir: badDraftDir, includeDrafts: true }), /draft/i);
  });

  test("computes reading time, updatedAt fallback, and sources", () => {
    const body = Array.from({ length: 450 }, () => "Heizungskeller").join(" ");
    const dir = makeBlogDir({
      "law.md": `---
title: E-Rechnungspflicht
description: Fristen im Handwerk
date: 2026-02-01
updated: 2026-05-12
category: Rechtslage
sources:
  - title: BMF-Schreiben E-Rechnung
    url: https://www.bundesfinanzministerium.de/example
---
${body}`,
    });

    const [post] = getAllPosts({ contentDir: dir, includeDrafts: false });

    assert.equal(post?.date, "2026-02-01");
    assert.equal(post?.updatedAt, "2026-05-12");
    assert.equal(post?.readingMinutes, 3);
    assert.deepEqual(post?.sources, [
      { title: "BMF-Schreiben E-Rechnung", url: "https://www.bundesfinanzministerium.de/example" },
    ]);
  });
});

describe("getPostBySlug", () => {
  test("returns post with rendered GFM HTML and blocks path traversal or hidden drafts", () => {
    const dir = makeBlogDir({
      "fristen.md": `---
title: Fristen
description: Tabelle
date: 2026-03-01
category: Rechtslage
---
## Übersicht

| Jahr | Pflicht |
| --- | --- |
| 2027 | > 800k EUR |

> Hinweis für Betriebe.
`,
      "draft-only.md": `---
title: Entwurf
description: Versteckt
date: 2026-03-02
category: Projekt
draft: true
---
Geheim.`,
    });

    const post = getPostBySlug("fristen", { contentDir: dir, includeDrafts: false });
    assert.notEqual(post, null);
    assert.match(post?.html ?? "", /<h2 id="uebersicht">Übersicht<\/h2>/);
    assert.deepEqual(post?.headings, [{ id: "uebersicht", text: "Übersicht" }]);
    assert.match(post?.html ?? "", /<table>/);
    assert.match(post?.html ?? "", /<blockquote>/);

    assert.equal(getPostBySlug("draft-only", { contentDir: dir, includeDrafts: false }), null);
    assert.equal(getPostBySlug("draft-only", { contentDir: dir, includeDrafts: true })?.title, "Entwurf");
    assert.equal(getPostBySlug("../fristen", { contentDir: dir, includeDrafts: true }), null);
    assert.equal(getPostBySlug("does-not-exist", { contentDir: dir, includeDrafts: true }), null);
  });
});

describe("renderPostHtml", () => {
  test("renders GitHub-flavored Markdown tables and links", () => {
    const html = renderPostHtml("Besuche [Bautackt](/demo/).");
    assert.match(html, /<a href="\/demo\/">Bautackt<\/a>/);
  });
});
