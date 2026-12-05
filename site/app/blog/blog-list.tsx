"use client";

import Link from "next/link";
import { useState } from "react";
import { BLOG_CATEGORIES, type BlogCategory, type BlogPostSummary } from "../../lib/blog-types";
import { Arrow } from "../chrome";

type Filter = "Alle" | BlogCategory;

const FILTERS: readonly Filter[] = ["Alle", ...BLOG_CATEGORIES];

export function BlogList({ posts }: { posts: (BlogPostSummary & { formattedDate: string })[] }) {
  const [active, setActive] = useState<Filter>("Alle");

  const visible = active === "Alle" ? posts : posts.filter((post) => post.category === active);

  return (
    <div>
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Blog-Kategorien">
        {FILTERS.map((filter) => {
          const selected = filter === active;
          return (
            <button
              key={filter}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => setActive(filter)}
              className={`rounded-ui-sm border px-4 py-2 text-sm font-bold transition-colors ${
                selected
                  ? "border-ink bg-ink text-white"
                  : "border-line bg-white text-ink hover:border-ink"
              }`}
            >
              {filter}
            </button>
          );
        })}
      </div>

      {visible.length === 0 ? (
        <div className="mt-10 rounded-ui border border-line bg-white p-8">
          <p className="text-lg font-bold text-ink">
            {posts.length === 0
              ? "Hier erscheinen bald die ersten Beiträge."
              : `In der Kategorie "${active}" gibt es noch keine Beiträge.`}
          </p>
          <p className="mt-2 text-soft">
            {posts.length === 0
              ? "Wir schreiben über den aktuellen Stand von Bautackt, die Rechtslage zu E-Rechnung und GoBD sowie Praxis aus dem SHK-Alltag."
              : "Wählen Sie eine andere Kategorie oder schauen Sie später wieder vorbei."}
          </p>
        </div>
      ) : (
        <ul className="mt-10 grid gap-6">
          {visible.map((post) => (
            <li key={post.slug}>
              <article className="rounded-ui border border-line bg-white p-6 transition-colors hover:border-ink md:p-8">
                <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-soft">
                  <span className="rounded-ui-sm bg-shop px-2.5 py-1 text-xs font-bold uppercase tracking-[0.04em] text-ink">
                    {post.category}
                  </span>
                  {post.draft && (
                    <span className="rounded-ui-sm bg-signal px-2.5 py-1 text-xs font-bold uppercase tracking-[0.04em] text-white">
                      Entwurf
                    </span>
                  )}
                  <time dateTime={post.date}>{post.formattedDate}</time>
                  <span aria-hidden>·</span>
                  <span>{post.readingMinutes} Min. Lesezeit</span>
                </div>
                <h2 className="mt-4 text-2xl font-extrabold tracking-[-0.02em] text-ink md:text-[1.75rem]">
                  <Link href={`/blog/${post.slug}/`} className="hover:text-signal-dark">
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-3 text-base leading-relaxed text-soft">{post.description}</p>
                <div className="mt-5">
                  <Link
                    href={`/blog/${post.slug}/`}
                    className="inline-flex items-center gap-2 text-sm font-bold text-signal-dark hover:text-ink"
                  >
                    Beitrag lesen
                    <Arrow className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
