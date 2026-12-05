import type { Metadata } from "next";
import { formatGermanDate, getAllPosts } from "../../lib/blog";
import { SITE_URL } from "../../lib/config";
import { Footer, Header } from "../chrome";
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
      <Header />
      <main className="flex-1 bg-shop">
        <div className="mx-auto max-w-4xl px-5 py-16 md:px-8 md:py-24">
          <p className="text-sm font-bold uppercase tracking-[0.06em] text-signal-dark">Blog</p>
          <h1 className="mt-3 text-4xl font-extrabold tracking-[-0.02em] text-ink md:text-5xl">
            Projektstand, Rechtslage und Praxis
          </h1>
          <div className="mt-6 h-1 w-16 bg-signal" />
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-soft">
            Was sich bei Bautackt tut, welche Fristen bei E-Rechnung und GoBD gelten und wie Betriebe im Keller ohne Netz sauber arbeiten.
          </p>
          <div className="mt-10">
            <BlogList posts={posts} />
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
