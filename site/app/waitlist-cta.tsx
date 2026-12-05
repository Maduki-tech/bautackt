import Link from "next/link";
import { Arrow } from "./chrome";
import { WaitlistInline } from "./waitlist-form";

/** Full-bleed signal band with instant waitlist signup and optional demo link. */
export function WaitlistBand({
  id,
  heading = "Auf die Warteliste.",
  description = "Kostenlos und unverbindlich. Wir melden uns, sobald Bautackt für die ersten SHK-Betriebe startet.",
  showDemoLink = true,
}: {
  id?: string;
  heading?: string;
  description?: string;
  showDemoLink?: boolean;
}) {
  return (
    <section id={id} className="scroll-mt-16 bg-signal text-white">
      <div className="mx-auto grid max-w-7xl gap-8 px-5 py-16 md:px-8 md:py-20 lg:grid-cols-[1fr_minmax(0,32rem)] lg:items-center lg:gap-16">
        <div>
          <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] text-balance md:text-5xl">
            {heading}
          </h2>
          <p className="mt-4 max-w-xl text-lg leading-relaxed text-white text-pretty">
            {description}
          </p>
          {showDemoLink && (
            <Link
              href="/demo/"
              className="mt-5 inline-flex min-h-11 items-center gap-2 text-sm font-bold text-white underline decoration-white/60 decoration-2 underline-offset-4 transition-colors hover:decoration-white"
            >
              Lieber erst ausprobieren? Demo starten
              <Arrow className="h-4 w-4" />
            </Link>
          )}
        </div>
        <WaitlistInline surface="signal" />
      </div>
    </section>
  );
}

/** Compact waitlist card for the end of blog articles. */
export function WaitlistArticleCard() {
  return (
    <aside
      aria-label="Warteliste"
      className="mt-14 border-t-4 border-ink bg-shop p-6 md:p-8"
    >
      <h2 className="text-2xl font-extrabold leading-tight tracking-[-0.02em] text-ink">
        Bautackt zum Start testen
      </h2>
      <p className="mt-2 max-w-[60ch] text-base leading-relaxed text-soft text-pretty">
        Trag dich kostenlos auf die Warteliste ein. Wir melden uns, sobald die ersten SHK-Betriebe starten können.
      </p>
      <div className="mt-5">
        <WaitlistInline surface="light" />
      </div>
    </aside>
  );
}
