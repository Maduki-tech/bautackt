import Link from "next/link";
import type { ReactNode } from "react";
import { ContactLink } from "./contact-link";
import { RevealAfter } from "./reveal-after";

export function Arrow({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="square" className={className} aria-hidden>
      <path d="M4 12h15m-6-6 6 6-6 6" />
    </svg>
  );
}

export function Check({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.6} strokeLinecap="square" className={className} aria-hidden>
      <path d="m5 12 5 5L20 7" />
    </svg>
  );
}

/** The one primary action style: signal red, rounded, heavy. */
export const buttonClass =
  "inline-flex items-center justify-center gap-3 rounded-ui bg-signal font-bold text-white transition-colors hover:bg-signal-dark active:bg-signal-dark disabled:cursor-not-allowed disabled:opacity-50";

export function ButtonLink({ href, children, big }: { href: string; children: ReactNode; big?: boolean }) {
  return (
    <Link
      href={href}
      className={`${buttonClass} whitespace-nowrap ${
        big
          ? "px-8 py-[1.125rem] text-lg"
          : "px-3.5 py-2 text-sm sm:px-5 sm:py-2.5 sm:text-[0.95rem]"
      }`}
    >
      {children}
      <Arrow className={big ? "h-5 w-5" : "h-4 w-4"} />
    </Link>
  );
}

/** `ctaAfter`: id of an element (the hero CTA); the header CTA stays hidden while that element is in view. */
export function Header({
  cta = true,
  ctaAfter,
  active,
}: {
  cta?: boolean;
  ctaAfter?: string;
  active?: "blog";
}) {
  const ctaButton = <ButtonLink href="/demo/">Demo starten</ButtonLink>;
  const blogActive = active === "blog";
  return (
    <header className="sticky top-0 z-30 border-b border-steel bg-ink text-white">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 md:gap-6 md:px-8">
        <Link href="/" className="text-xl font-extrabold uppercase tracking-[0.04em]">
          Bautackt
        </Link>
        <nav className="flex items-center gap-4 text-[0.95rem] font-medium text-mute md:gap-7">
          <Link href="/#ablauf" className="hidden hover:text-white md:inline">Ablauf</Link>
          <Link href="/#e-rechnung" className="hidden hover:text-white md:inline">E-Rechnung</Link>
          <Link href="/#fragen" className="hidden hover:text-white md:inline">Fragen</Link>
          <Link
            href="/blog/"
            aria-current={blogActive ? "page" : undefined}
            className={`inline-flex min-h-11 items-center transition-colors ${
              blogActive
                ? "font-semibold text-white underline decoration-signal decoration-2 underline-offset-8"
                : "hover:text-white"
            }`}
          >
            Blog
          </Link>
          {cta && (ctaAfter ? <RevealAfter targetId={ctaAfter}>{ctaButton}</RevealAfter> : ctaButton)}
        </nav>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto bg-ink text-mute">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-5 py-10 text-sm md:flex-row md:items-center md:justify-between md:px-8">
        <span className="font-extrabold uppercase tracking-[0.04em] text-white">Bautackt</span>
        <div className="flex flex-col gap-2 md:flex-row md:gap-7">
          <Link href="/#warteliste" className="hover:text-white">Warteliste</Link>
          <Link href="/blog/" className="hover:text-white">Blog</Link>
          <ContactLink className="hover:text-white" />
          <Link href="/impressum/" className="hover:text-white">Impressum</Link>
          <Link href="/datenschutz/" className="hover:text-white">Datenschutz</Link>
        </div>
      </div>
    </footer>
  );
}

/** Simple page shell for the short pages (legal, confirmation). */
export function PlainPage({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <Header />
      <main className="flex-1 bg-shop">
        <div className="mx-auto max-w-3xl px-5 py-20 md:px-8 md:py-28">
          <h1 className="text-4xl font-extrabold tracking-[-0.02em] md:text-5xl">{title}</h1>
          <div className="mt-6 h-1 w-16 bg-signal" />
          <div className="mt-8 text-lg leading-relaxed text-soft">{children}</div>
        </div>
      </main>
      <Footer />
    </>
  );
}
