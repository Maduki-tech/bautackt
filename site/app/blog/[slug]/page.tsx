import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatGermanDate, getAllPosts, getPostBySlug } from "../../../lib/blog";
import { SITE_URL } from "../../../lib/config";
import { Arrow, Footer, Header } from "../../chrome";
import { ContactLink } from "../../contact-link";
import { WaitlistArticleCard } from "../../waitlist-cta";

export function generateStaticParams() {
  return getAllPosts().map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  const url = `${SITE_URL}/blog/${post.slug}/`;
  return {
    title: `${post.title} | Bautackt Blog`,
    description: post.description,
    alternates: { canonical: url },
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url,
      publishedTime: post.date,
      modifiedTime: post.updatedAt,
      section: post.category,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) notFound();

  const otherPosts = getAllPosts()
    .filter((item) => item.slug !== post.slug)
    .slice(0, 3);

  const isLaw = post.category === "Rechtslage";
  const hasSeparateUpdate = post.updatedAt !== post.date;
  const publishedLabel = formatGermanDate(post.date);
  const updatedLabel = formatGermanDate(post.updatedAt);

  return (
    <>
      <Header active="blog" />
      <main className="flex-1">
        {/* Dark editorial header band, aligned to max-w-7xl. */}
        <header className="bg-ink text-white">
          <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 md:py-16">
            <Link
              href="/blog/"
              className="inline-flex min-h-11 items-center gap-2 text-sm font-bold text-mute transition-colors hover:text-white"
            >
              ← Alle Beiträge
            </Link>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold tabular-nums text-mute">
              <span className="text-xs font-extrabold uppercase tracking-[0.06em] text-white">
                {post.category}
              </span>
              {post.draft && (
                <span className="rounded-ui-sm border border-steel px-2 py-0.5 text-xs font-semibold uppercase tracking-[0.04em] text-mute">
                  Entwurf
                </span>
              )}
              <time dateTime={post.date}>{publishedLabel}</time>
              <span>{post.readingMinutes} Min. Lesezeit</span>
              {hasSeparateUpdate && <span>Stand: {updatedLabel}</span>}
            </div>

            <h1 className="mt-4 max-w-4xl text-3xl font-extrabold leading-[1.05] tracking-[-0.025em] text-balance md:text-5xl">
              {post.title}
            </h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-mute text-pretty">
              {post.description}
            </p>
          </div>
        </header>

        {/* Two-column max-w-7xl article band: sticky rail + 65-70ch prose. */}
        <article className="bg-white">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[16rem_minmax(0,44rem)] lg:gap-16">
            <aside className="lg:sticky lg:top-24 lg:self-start">
              {post.headings.length > 0 && (
                <details className="faq border-y border-line lg:hidden">
                  <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between py-3 text-sm font-extrabold uppercase tracking-[0.04em] text-ink [&::-webkit-details-marker]:hidden">
                    Auf dieser Seite
                    <svg
                      viewBox="0 0 24 24"
                      className="h-4 w-4 shrink-0 text-signal faq-icon"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2.6}
                      aria-hidden
                    >
                      <path d="M12 4v16M4 12h16" />
                    </svg>
                  </summary>
                  <nav aria-label="Inhaltsverzeichnis" className="faq-answer pb-4">
                    <ul className="space-y-2 text-sm">
                      {post.headings.map((h) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                            className="inline-flex min-h-9 items-center font-medium text-soft hover:text-ink"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                      {post.sources.length > 0 && (
                        <li>
                          <a
                            href="#quellen"
                            className="inline-flex min-h-9 items-center font-medium text-soft hover:text-ink"
                          >
                            Quellen
                          </a>
                        </li>
                      )}
                    </ul>
                  </nav>
                </details>
              )}

              <div className="hidden lg:block">
                {post.headings.length > 0 && (
                  <nav aria-label="Inhaltsverzeichnis" className="border-t-4 border-ink pt-4">
                    <p className="text-xs font-extrabold uppercase tracking-[0.06em] text-ink">
                      Auf dieser Seite
                    </p>
                    <ul className="mt-4 space-y-2.5 text-sm">
                      {post.headings.map((h) => (
                        <li key={h.id}>
                          <a
                            href={`#${h.id}`}
                            className="block leading-snug text-soft transition-colors hover:text-ink"
                          >
                            {h.text}
                          </a>
                        </li>
                      ))}
                      {post.sources.length > 0 && (
                        <li>
                          <a
                            href="#quellen"
                            className="block leading-snug text-soft transition-colors hover:text-ink"
                          >
                            Quellen
                          </a>
                        </li>
                      )}
                    </ul>
                  </nav>
                )}

                <dl className={`${post.headings.length > 0 ? "mt-8" : ""} border-t border-line pt-5 text-sm`}>
                  <div className="flex justify-between gap-4 py-1.5">
                    <dt className="text-soft">Kategorie</dt>
                    <dd className="font-bold text-ink">{post.category}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5">
                    <dt className="text-soft">Stand</dt>
                    <dd className="font-semibold tabular-nums text-ink">{updatedLabel}</dd>
                  </div>
                  <div className="flex justify-between gap-4 py-1.5">
                    <dt className="text-soft">Lesezeit</dt>
                    <dd className="font-semibold tabular-nums text-ink">
                      {post.readingMinutes} Min.
                    </dd>
                  </div>
                </dl>
              </div>
            </aside>

            <div className="min-w-0">
              {isLaw && (
                <aside
                  aria-label="Rechtlicher Hinweis"
                  className="mb-10 border-t-4 border-ink bg-shop p-5 text-sm leading-relaxed text-soft"
                >
                  <p className="max-w-[65ch] text-pretty">
                    <strong className="text-ink">Rechtlicher Hinweis (Stand: {updatedLabel}):</strong>{" "}
                    Dieser Beitrag dient der allgemeinen Information und ersetzt keine Beratung durch deinen Steuerberater oder eine Rechtsanwältin bzw. einen Rechtsanwalt.
                  </p>
                </aside>
              )}

              <div
                className="blog-prose"
                dangerouslySetInnerHTML={{ __html: post.html }}
              />

              {post.sources.length > 0 && (
                <section id="quellen" className="mt-14 scroll-mt-24 border-t-4 border-ink pt-6">
                  <h2 className="text-xl font-extrabold tracking-[-0.02em] text-ink">Quellen</h2>
                  <ul className="mt-4 divide-y divide-line border-b border-line text-sm">
                    {post.sources.map((source) => (
                      <li key={source.url} className="py-3">
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-semibold text-signal-dark underline underline-offset-3 hover:text-ink"
                        >
                          {source.title}
                        </a>
                      </li>
                    ))}
                  </ul>
                </section>
              )}

              <WaitlistArticleCard />
            </div>
          </div>
        </article>

        {/* Further reading + back link + direct contact on workshop grey. */}
        <section className="bg-shop">
          <div className="mx-auto grid max-w-7xl gap-10 px-5 py-14 md:px-8 md:py-20 lg:grid-cols-[0.8fr_1.2fr] lg:gap-14">
            <div>
              <h2 className="text-3xl font-extrabold leading-[1.08] tracking-[-0.025em] text-ink md:text-4xl">
                Weiterlesen
              </h2>
              <p className="mt-4 text-base leading-relaxed text-soft text-pretty">
                Noch eine Frage zum Thema? Schreib mir direkt:{" "}
                <ContactLink
                  label=""
                  className="font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4"
                />
              </p>
              <Link
                href="/blog/"
                className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-ink underline decoration-signal decoration-2 underline-offset-4 hover:text-signal-dark"
              >
                ← Alle Beiträge ansehen
              </Link>
            </div>

            {otherPosts.length > 0 && (
              <ul className="divide-y divide-line border-t-4 border-ink border-b border-b-line">
                {otherPosts.map((item) => (
                  <li key={item.slug} className="group relative py-6">
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold uppercase tracking-[0.05em] text-soft">
                      <span className="text-ink">{item.category}</span>
                      <time dateTime={item.date} className="font-semibold normal-case tracking-normal tabular-nums">
                        {formatGermanDate(item.date)}
                      </time>
                      <span className="font-semibold normal-case tracking-normal tabular-nums">
                        {item.readingMinutes} Min. Lesezeit
                      </span>
                    </div>
                    <h3 className="mt-2 text-xl font-extrabold tracking-[-0.02em] text-ink text-balance">
                      <Link
                        href={`/blog/${item.slug}/`}
                        className="transition-colors after:absolute after:inset-0 group-hover:text-signal-dark"
                      >
                        {item.title}
                      </Link>
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-soft text-pretty">
                      {item.description}
                    </p>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>

        {/* Full-bleed closing CTA band, matching the landing page (no duplicate red button). */}
        <section className="bg-signal text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:px-8 md:py-20 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-balance md:text-5xl">
                In 60 Sekunden selbst ausprobieren.
              </h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white text-pretty">
                Stempeln, Baustellenbericht und geprüfte E-Rechnung im Klick-Durchlauf, direkt im Browser und ohne Anmeldung.
              </p>
            </div>
            <Link
              href="/demo/"
              className="inline-flex shrink-0 items-center justify-center gap-3 rounded-ui bg-ink px-8 py-[1.125rem] text-lg font-bold text-white transition-colors hover:bg-black"
            >
              Demo starten
              <Arrow />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
