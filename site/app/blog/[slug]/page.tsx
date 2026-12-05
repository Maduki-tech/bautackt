import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { formatGermanDate, getAllPosts, getPostBySlug } from "../../../lib/blog";
import { SITE_URL } from "../../../lib/config";
import { ButtonLink, Footer, Header } from "../../chrome";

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

  const isLaw = post.category === "Rechtslage";

  return (
    <>
      <Header />
      <main className="flex-1 bg-shop">
        <article className="mx-auto max-w-3xl px-5 py-14 md:px-8 md:py-20">
          <Link href="/blog/" className="text-sm font-bold text-soft hover:text-ink">
            ← Zurück zum Blog
          </Link>

          <header className="mt-6">
            <div className="flex flex-wrap items-center gap-3 text-sm font-semibold text-soft">
              <span className="rounded-ui-sm bg-white px-2.5 py-1 text-xs font-bold uppercase tracking-[0.04em] text-ink border border-line">
                {post.category}
              </span>
              {post.draft && (
                <span className="rounded-ui-sm bg-signal px-2.5 py-1 text-xs font-bold uppercase tracking-[0.04em] text-white">
                  Entwurf
                </span>
              )}
              <time dateTime={post.date}>{formatGermanDate(post.date)}</time>
              <span aria-hidden>·</span>
              <span>{post.readingMinutes} Min. Lesezeit</span>
              {isLaw && (
                <>
                  <span aria-hidden>·</span>
                  <span>Stand: {formatGermanDate(post.updatedAt)}</span>
                </>
              )}
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-[-0.02em] text-ink md:text-5xl">
              {post.title}
            </h1>
            <div className="mt-6 h-1 w-16 bg-signal" />
            <p className="mt-6 text-lg leading-relaxed text-soft">{post.description}</p>
          </header>

          {isLaw && (
            <aside
              aria-label="Rechtlicher Hinweis"
              className="mt-8 rounded-ui-sm border border-line bg-white p-5 text-sm leading-relaxed text-soft"
            >
              <strong className="text-ink">Hinweis (Stand: {formatGermanDate(post.updatedAt)}):</strong>{" "}
              Dieser Beitrag dient der allgemeinen Information und ersetzt keine Beratung durch Ihren Steuerberater oder eine Rechtsanwältin bzw. einen Rechtsanwalt.
            </aside>
          )}

          <div
            className="blog-prose mt-10 rounded-ui border border-line bg-white p-6 md:p-10"
            dangerouslySetInnerHTML={{ __html: post.html }}
          />

          {post.sources.length > 0 && (
            <section className="mt-8 rounded-ui border border-line bg-white p-6 md:p-8">
              <h2 className="text-lg font-extrabold text-ink">Quellen</h2>
              <ul className="mt-3 list-disc space-y-2 pl-5 text-sm text-soft">
                {post.sources.map((source) => (
                  <li key={source.url}>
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

          <section className="mt-10 rounded-ui bg-ink p-7 text-white md:p-9">
            <h2 className="text-2xl font-extrabold tracking-[-0.02em]">
              In 60 Sekunden selbst ausprobieren
            </h2>
            <p className="mt-3 max-w-xl text-base leading-relaxed text-mute">
              Stempeln, Baustellenbericht und geprüfte E-Rechnung im Klick-Durchlauf. Ohne Anmeldung.
            </p>
            <div className="mt-6">
              <ButtonLink href="/demo/">Demo starten</ButtonLink>
            </div>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
