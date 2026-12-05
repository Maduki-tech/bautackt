import type { Metadata } from "next";
import { Suspense } from "react";
import { formatGermanDate, getAllPosts } from "../../lib/blog";
import { SITE_URL } from "../../lib/config";
import { Footer, Header } from "../chrome";
import { WaitlistBand } from "../waitlist-cta";
import { BlogList } from "./blog-list";

export const metadata: Metadata = {
  title: "Blog: Projektstand, Rechtslage und Praxis | Bautackt",
  description:
    "Aktueller Stand von Bautackt, Rechtslage zu E-Rechnungspflicht, GoBD und Arbeitszeiterfassung sowie Praxis aus dem SHK-Handwerk.",
  alternates: {
    canonical: `${SITE_URL}/blog/`,
    types: {
      "application/rss+xml": `${SITE_URL}/blog/rss.xml/`,
    },
  },
  openGraph: {
    type: "website",
    title: "Blog: Projektstand, Rechtslage und Praxis | Bautackt",
    description:
      "Aktueller Stand von Bautackt, Rechtslage zu E-Rechnungspflicht, GoBD und Arbeitszeiterfassung sowie Praxis aus dem SHK-Handwerk.",
    url: `${SITE_URL}/blog/`,
  },
};

export default function BlogIndexPage() {
  const posts = getAllPosts().map((post) => ({
    ...post,
    formattedDate: formatGermanDate(post.date),
  }));

  return (
    <>
      <Header active="blog" />
      <main className="flex-1">
        {/* Editorial header band on dark. */}
        <section className="bg-ink text-white">
          <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:px-8 md:py-24 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-14">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-balance md:text-6xl">
              Projektstand, Rechtslage und Praxis
            </h1>
            <div>
              <p className="text-lg leading-relaxed text-mute text-pretty">
                Was sich bei Bautackt tut, welche Fristen bei E-Rechnung und GoBD gelten und wie Betriebe im Keller ohne Netz sauber arbeiten.
              </p>
              <a
                href="/blog/rss.xml/"
                className="mt-4 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline decoration-signal decoration-2 underline-offset-4 transition-colors hover:text-mute"
              >
                RSS-Feed abonnieren
              </a>
            </div>
          </div>
        </section>

        {/* Ruled post index on white. */}
        <section className="bg-white">
          <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 md:py-20">
            <Suspense fallback={null}>
              <BlogList posts={posts} />
            </Suspense>
          </div>
        </section>

        {/* Instant waitlist signup band. */}
        <WaitlistBand
          heading="Nichts verpassen, wenn Bautackt startet."
          description="Trag dich kostenlos auf die Warteliste ein. Wir melden uns, sobald die ersten SHK-Betriebe testen können."
        />
      </main>
      <Footer />
    </>
  );
}
