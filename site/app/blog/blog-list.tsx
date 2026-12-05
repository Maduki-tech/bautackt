"use client";

import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { BLOG_CATEGORIES, type BlogCategory, type BlogPostSummary } from "../../lib/blog-types";
import { Arrow } from "../chrome";

type Filter = "Alle" | BlogCategory;

const PARAM_TO_CATEGORY: Record<string, BlogCategory | undefined> = {
  projekt: "Projekt",
  rechtslage: "Rechtslage",
  praxis: "Praxis",
};

const CATEGORY_TO_PARAM: Record<BlogCategory, string> = {
  Projekt: "projekt",
  Rechtslage: "rechtslage",
  Praxis: "praxis",
};

export function BlogList({ posts }: { posts: (BlogPostSummary & { formattedDate: string })[] }) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const rawParam = searchParams.get("kategorie")?.toLowerCase() ?? "";
  const active: Filter = PARAM_TO_CATEGORY[rawParam] ?? "Alle";

  const counts: Record<Filter, number> = {
    Alle: posts.length,
    Projekt: 0,
    Rechtslage: 0,
    Praxis: 0,
  };
  for (const post of posts) {
    counts[post.category] += 1;
  }

  const availableFilters: Filter[] = [
    "Alle",
    ...BLOG_CATEGORIES.filter((cat) => counts[cat] > 0 || cat === active),
  ];

  const visible = active === "Alle" ? posts : posts.filter((post) => post.category === active);

  function selectFilter(next: Filter) {
    const params = new URLSearchParams(searchParams.toString());
    if (next === "Alle") {
      params.delete("kategorie");
    } else {
      params.set("kategorie", CATEGORY_TO_PARAM[next]);
    }
    const qs = params.toString();
    router.replace(qs ? `/blog/?${qs}` : "/blog/", { scroll: false });
  }

  return (
    <div>
      {availableFilters.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Blog-Kategorien"
            className="flex flex-nowrap items-center gap-2 overflow-x-auto pb-1"
          >
            {availableFilters.map((filter) => {
              const selected = filter === active;
              return (
                <button
                  key={filter}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => selectFilter(filter)}
                  className={`inline-flex min-h-11 shrink-0 items-center gap-2 rounded-ui-sm border px-4 text-sm font-bold transition-colors ${
                    selected
                      ? "border-ink bg-ink text-white"
                      : "border-line bg-white text-ink hover:border-ink"
                  }`}
                >
                  <span>{filter}</span>
                  <span
                    className={`tabular-nums text-xs ${
                      selected ? "text-mute" : "text-soft"
                    }`}
                  >
                    {counts[filter]}
                  </span>
                </button>
              );
            })}
          </div>
          <p className="text-sm font-semibold tabular-nums text-soft" aria-live="polite">
            {visible.length === 1 ? "1 Beitrag" : `${visible.length} Beiträge`}
            {active !== "Alle" ? ` in ${active}` : ""}
          </p>
        </div>
      )}

      {visible.length === 0 ? (
        <div className="mt-8 border-t-4 border-ink py-10">
          <p className="text-xl font-extrabold tracking-[-0.02em] text-ink">
            {posts.length === 0
              ? "Hier erscheinen bald die ersten Beiträge."
              : `In der Kategorie „${active}“ gibt es noch keine Beiträge.`}
          </p>
          <p className="mt-2 max-w-xl text-base leading-relaxed text-soft text-pretty">
            {posts.length === 0
              ? "Wir schreiben über den aktuellen Stand von Bautackt, die Rechtslage zu E-Rechnung und GoBD sowie Praxis aus dem SHK-Alltag."
              : "Wähl eine andere Kategorie oder zeig wieder alle Beiträge an."}
          </p>
          {posts.length > 0 && (
            <button
              type="button"
              onClick={() => selectFilter("Alle")}
              className="mt-6 inline-flex min-h-11 items-center rounded-ui-sm border border-ink bg-ink px-5 text-sm font-bold text-white transition-colors hover:bg-black"
            >
              Alle Beiträge anzeigen
            </button>
          )}
        </div>
      ) : (
        <ul className="mt-8 divide-y divide-line border-t-4 border-ink border-b border-b-line">
          {visible.map((post) => (
            <li key={post.slug}>
              <article className="group relative grid gap-4 py-8 md:grid-cols-[15rem_1fr] md:gap-12 md:py-10">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 md:flex-col md:items-start md:gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-[0.06em] text-ink">
                      {post.category}
                    </span>
                    {post.draft && (
                      <span className="rounded-ui-sm border border-steel px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.04em] text-soft">
                        Entwurf
                      </span>
                    )}
                  </div>
                  <time dateTime={post.date} className="text-sm font-medium tabular-nums text-soft">
                    {post.formattedDate}
                  </time>
                  <span className="text-sm tabular-nums text-soft">
                    {post.readingMinutes} Min. Lesezeit
                  </span>
                </div>

                <div>
                  <h2 className="text-2xl font-extrabold leading-[1.15] tracking-[-0.02em] text-ink text-balance md:text-[1.85rem]">
                    <Link
                      href={`/blog/${post.slug}/`}
                      className="transition-colors after:absolute after:inset-0 group-hover:text-signal-dark"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="mt-3 max-w-3xl text-base leading-relaxed text-soft text-pretty">
                    {post.description}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-signal-dark transition-colors group-hover:text-ink">
                    Beitrag lesen
                    <Arrow className="h-4 w-4" />
                  </span>
                </div>
              </article>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
