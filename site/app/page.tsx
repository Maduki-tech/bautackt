import Link from "next/link";
import { Arrow, ButtonLink, Check, Footer, Header } from "./chrome";
import { ContactLink } from "./contact-link";
import { DemoPhone } from "./demo/demo-phone";

// The flow as a before/after: what the step costs today, what it costs with Bautackt.
const steps = [
  {
    title: "Stempeln",
    before: "Stundenzettel im Transporter, abends im Büro abtippen.",
    after: "Ein Tipp beim Kunden, die Zeit läuft pro Auftrag. Pausen und Korrekturen werden protokolliert.",
    detail: "08:02 eingestempelt · Wartung Gasbrennwertkessel",
  },
  {
    title: "Baustellenbericht",
    before: "Abends aus dem Gedächtnis schreiben, die Fotos liegen irgendwo im Handy.",
    after: "Fotos, Notiz, verbautes Material und die Unterschrift vom Kunden. Fertig als PDF, noch vor Ort.",
    detail: "3 Fotos · 2 Positionen Material · unterschrieben",
  },
  {
    title: "E-Rechnung",
    before: "Später im Büro aus Zetteln und Bericht zusammentippen.",
    after: "Entsteht aus Zeit und Material. Der Validator prüft sie, erst dann geht sie per E-Mail raus.",
    detail: "XRechnung RE-2026-0412 · gültig",
  },
  {
    title: "DATEV-Export",
    before: "Rechnungen zusammensuchen und dem Steuerberater bringen.",
    after: "Am Monatsende ein sauberer Export. Verschickte Rechnungen bleiben unverändert archiviert.",
    detail: "Export November · GoBD-archiviert",
  },
];

const promises = [
  {
    title: "Läuft ohne Netz.",
    text: "Heizungskeller, Neubau, Funkloch: Jeder Eintrag landet zuerst auf dem Handy und wird synchronisiert, sobald wieder Empfang da ist.",
  },
  {
    title: "Verliert nichts.",
    text: "Ein Stempel oder Bericht übersteht App-Absturz, Neustart und Tage ohne Empfang. Oben im Bild steht immer, was schon im Büro angekommen ist.",
  },
  {
    title: "Schickt nur gültige Rechnungen.",
    text: "Jede E-Rechnung wird vor dem Versand geprüft. Eine fehlerhafte Datei verlässt die App nicht.",
  },
  {
    title: "Ändert nichts im Nachhinein.",
    text: "Verschickte Rechnungen bleiben, wie sie sind. Korrekturen kommen als neue Rechnung, mit Protokoll, so wie es die GoBD verlangt.",
  },
];

const deadlines = [
  { year: "Seit 2025", text: "Jeder Betrieb muss E-Rechnungen empfangen können.", now: true },
  { year: "2027", text: "Betriebe über 800.000 € Umsatz schicken Rechnungen an Firmenkunden nur noch als E-Rechnung." },
  { year: "2028", text: "Das gilt für alle Betriebe. Eine PDF per E-Mail ist dann keine gültige Rechnung mehr." },
];

const faqs = [
  {
    q: "Was kostet die Warteliste?",
    a: "Nichts. Du trägst dich mit deiner E-Mail ein und bekommst Bescheid, sobald Bautackt startet. Keine Zahlung, kein Abo, jederzeit wieder austragen.",
  },
  {
    q: "Funktioniert das wirklich ohne Netz?",
    a: "Ja. Alles wird zuerst auf dem Handy gespeichert und synchronisiert, sobald wieder Empfang da ist. Auch nach App-Absturz oder Neustart ist nichts weg.",
  },
  {
    q: "Brauche ich das wegen der E-Rechnungspflicht?",
    a: "Ab 2027 (über 800.000 € Umsatz) bzw. 2028 (alle) müssen Rechnungen an Firmenkunden als E-Rechnung raus. Bautackt erzeugt ZUGFeRD und XRechnung und prüft jede Datei vor dem Versand.",
  },
  {
    q: "Wo liegen meine Daten?",
    a: "In Rechenzentren in Deutschland bzw. der EU.",
  },
];

export default function Home() {
  return (
    <>
      <Header ctaAfter="hero-cta" />
      <main className="flex-1">
        {/* Hero: the outcome left, the finished invoice right. The playable demo lives on /demo/. */}
        <section className="bg-ink text-white">
          <div className="mx-auto grid max-w-7xl items-start gap-8 px-5 py-8 md:gap-12 md:px-8 md:py-20 lg:grid-cols-[1fr_auto] lg:gap-20">
            <div className="min-w-0">
              <h1 className="max-w-4xl text-[clamp(2rem,11vw,2.75rem)] font-extrabold leading-[1.02] tracking-[-0.03em] md:text-7xl">
                Rechnung fertig, <span className="text-signal">bevor du vom Hof fährst.</span>
              </h1>
              <p className="mt-5 max-w-xl text-pretty text-lg leading-relaxed text-mute md:mt-6 md:text-xl">
                Für SHK-Betriebe: Stempeln, Bericht mit Unterschrift und geprüfte E-Rechnung in einem Ablauf auf dem Handy. Auch im Heizungskeller ohne Netz geht nichts verloren.
              </p>
              <div id="hero-cta" className="mt-7 flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-7 md:mt-9">
                <ButtonLink href="/demo/" big>Demo starten</ButtonLink>
                <Link href="#ablauf" className="inline-flex items-center gap-2 font-semibold text-white underline-offset-4 hover:underline">
                  So läuft ein Auftrag
                </Link>
              </div>
              <p className="mt-4 text-sm text-mute">2 Minuten im Browser, ohne Anmeldung. Danach kannst du dich auf die Warteliste setzen.</p>
            </div>
            <div className="flex min-w-0 justify-center">
              <DemoPhone preview />
            </div>
          </div>
        </section>

        {/* Flow, as before/after. */}
        <section id="ablauf" className="scroll-mt-16 bg-white">
          <div className="mx-auto max-w-7xl px-5 py-20 md:px-8 md:py-28">
            <h2 className="max-w-3xl text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] md:text-5xl">
              Ein Auftrag, ein Weg. Vom Keller bis zum Steuerberater.
            </h2>
            <p className="mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-soft">
              Was sonst später im Büro liegen bleibt, ist mit Bautackt beim Kunden erledigt.
            </p>
            <div className="mt-14 border-t-4 border-ink">
              <div className="hidden grid-cols-[15rem_1fr_1fr] gap-10 border-b border-line py-4 text-sm font-bold lg:grid" aria-hidden>
                <span />
                <span className="text-soft">Bisher</span>
                <span>Mit Bautackt</span>
              </div>
              <ol>
                {steps.map((s, i) => (
                  <li key={s.title} className="grid gap-4 border-b border-line py-8 lg:grid-cols-[15rem_1fr_1fr] lg:gap-10">
                    <h3 className="flex items-baseline gap-3 text-2xl font-extrabold tracking-[-0.01em]">
                      <span className="tabular-nums text-signal">{i + 1}</span>
                      {s.title}
                    </h3>
                    <div>
                      <p className="text-sm font-bold text-soft lg:sr-only">Bisher</p>
                      <p className="mt-1 text-pretty leading-relaxed text-soft lg:mt-0">{s.before}</p>
                    </div>
                    <div>
                      <p className="text-sm font-bold lg:sr-only">Mit Bautackt</p>
                      <p className="mt-1 text-pretty leading-relaxed lg:mt-0">{s.after}</p>
                      <p className="mt-4 text-pretty rounded-ui-sm bg-shop px-3 py-2.5 text-sm text-soft">
                        <span className="font-semibold text-ink">Beispiel:</span> {s.detail}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Reliability, on dark. */}
        <section className="bg-ink-2 text-white">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] md:text-5xl">Zuverlässig ist die Funktion.</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-mute">
                Andere Apps verlieren Stempel und Berichte, sobald das Netz weg ist. Bautackt ist von Anfang an für den Einsatz ohne Empfang gebaut.
              </p>
            </div>
            <ul className="divide-y divide-steel border-y border-steel">
              {promises.map((p) => (
                <li key={p.title} className="grid gap-2 py-7 md:grid-cols-[16rem_1fr] md:gap-8">
                  <h3 className="flex items-start gap-3 text-xl font-bold">
                    <Check className="mt-1 h-5 w-5 shrink-0 text-signal" />
                    {p.title}
                  </h3>
                  <p className="leading-relaxed text-mute">{p.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Deadline. */}
        <section id="e-rechnung" className="scroll-mt-16 bg-shop">
          <div className="mx-auto grid max-w-7xl gap-14 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] md:text-5xl">Die E-Rechnung kommt. Für jeden Betrieb.</h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-soft">
                Rechnungen an Firmenkunden müssen bald als strukturierte Datei raus. Ob und ab wann es dich betrifft, klärt dein Steuerberater.
              </p>
            </div>
            <ol className="border-t-4 border-ink">
              {deadlines.map((d) => (
                <li key={d.year} className="grid grid-cols-[7.5rem_1fr] items-baseline gap-6 border-b border-line py-6 md:grid-cols-[10rem_1fr]">
                  <span className={`font-extrabold tabular-nums tracking-[-0.02em] ${d.now ? "text-2xl text-soft" : "text-4xl text-signal md:text-5xl"}`}>{d.year}</span>
                  <span className="text-lg leading-snug">{d.text}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Closing call. */}
        <section className="bg-signal text-white">
          <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 py-16 md:px-8 md:py-20 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] md:text-5xl">Spiel einen Auftrag durch.</h2>
              <p className="mt-4 max-w-2xl text-lg leading-relaxed text-white">
                Einstempeln, Bericht mit Unterschrift, geprüfte E-Rechnung. Wenn es so bei dir laufen soll, trägst du dich am Ende kostenlos auf die Warteliste ein.
              </p>
            </div>
            <Link href="/demo/" className="inline-flex shrink-0 items-center justify-center gap-3 rounded-ui bg-ink px-8 py-[1.125rem] text-lg font-bold text-white transition-colors hover:bg-black">
              Demo starten
              <Arrow />
            </Link>
          </div>
        </section>

        {/* FAQ. */}
        <section id="fragen" className="scroll-mt-16 bg-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-5 py-20 md:px-8 md:py-28 lg:grid-cols-[0.8fr_1.2fr]">
            <div>
              <h2 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] md:text-5xl">Fragen</h2>
              <p className="mt-5 text-lg leading-relaxed text-soft">
                Noch etwas offen? Schreib mir direkt:{" "}
                <ContactLink label="" className="font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4" />
              </p>
            </div>
            <div className="border-t-4 border-ink">
              {faqs.map((f) => (
                <details key={f.q} className="faq border-b border-line">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-6 text-xl font-bold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-signal faq-icon" fill="none" stroke="currentColor" strokeWidth={2.6} aria-hidden>
                      <path d="M12 4v16M4 12h16" />
                    </svg>
                  </summary>
                  <p className="faq-answer pb-6 text-lg leading-relaxed text-soft">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
