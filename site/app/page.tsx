import Link from "next/link";
import type { ReactNode } from "react";
import { ContactLink } from "./contact-link";

const steps = [
  {
    title: "Stempeln",
    text: "Ein Tipp beim Kunden, Zeit läuft pro Auftrag. Pause und Korrektur mit Protokoll.",
    icon: <path d="M12 7v5l3 2M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0Z" />,
  },
  {
    title: "Baustellenbericht",
    text: "Fotos, Notiz, verbautes Material, Unterschrift vom Kunden. Fertig als PDF.",
    icon: <path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2M9 5a2 2 0 0 0 2 2h2a2 2 0 0 0 2-2M9 5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2m-6 9 2 2 4-4" />,
  },
  {
    title: "E-Rechnung",
    text: "ZUGFeRD / XRechnung aus Zeit und Material, geprüft und per E-Mail raus.",
    icon: <path d="M14 3v4a1 1 0 0 0 1 1h4M17 21H7a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h7l5 5v11a2 2 0 0 1-2 2ZM9 13h6M9 17h4" />,
  },
  {
    title: "DATEV-Export",
    text: "Sauberer Export für den Steuerberater, GoBD-konform archiviert.",
    icon: <path d="M4 16v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2M7 10l5 5 5-5M12 15V3" />,
  },
];

const promises = [
  {
    title: "Läuft ohne Netz",
    text: "Jeder Eintrag landet zuerst auf dem Handy. Keller, Neubau, Funkloch: Die App arbeitet weiter und synchronisiert, sobald wieder Empfang da ist.",
    icon: <path d="M3 3l18 18M8.5 16.5a5 5 0 0 1 7 0M5 12.9a10 10 0 0 1 5.2-2.8M19 12.9a10 10 0 0 0-2.2-1.6M2 8.8a15 15 0 0 1 4.2-2.6M22 8.8A15 15 0 0 0 10.7 5M12 20h.01" />,
  },
  {
    title: "Nichts geht verloren",
    text: "Ein Stempel oder Bericht übersteht App-Absturz, Neustart und Tage ohne Empfang. Oben im Bild siehst du immer, was schon synchronisiert ist.",
    icon: <path d="M12 3 4 6v6c0 5 3.4 8.3 8 9 4.6-.7 8-4 8-9V6l-8-3Zm-3 9 2 2 4-4" />,
  },
  {
    title: "Rechnung geprüft, bevor sie rausgeht",
    text: "Jede E-Rechnung läuft vor dem Versand durch den Validator. Eine fehlerhafte Datei verlässt die App nicht.",
    icon: <path d="M9 12l2 2 4-4M7.8 4.7a3.4 3.4 0 0 0 1.9-.8 3.4 3.4 0 0 1 4.6 0c.5.5 1.2.7 1.9.8a3.4 3.4 0 0 1 3.1 3.1c.1.7.3 1.4.8 1.9a3.4 3.4 0 0 1 0 4.6c-.5.5-.7 1.2-.8 1.9a3.4 3.4 0 0 1-3.1 3.1c-.7.1-1.4.3-1.9.8a3.4 3.4 0 0 1-4.6 0 3.4 3.4 0 0 0-1.9-.8 3.4 3.4 0 0 1-3.1-3.1c-.1-.7-.3-1.4-.8-1.9a3.4 3.4 0 0 1 0-4.6c.5-.5.7-1.2.8-1.9a3.4 3.4 0 0 1 3.1-3.1Z" />,
  },
];

const facts = [
  { value: "< 60 s", label: "Auftrag abschließen" },
  { value: "2027 / 2028", label: "E-Rechnungspflicht B2B" },
  { value: "ZUGFeRD + XRechnung", label: "geprüft vor Versand" },
  { value: "DE / EU", label: "Serverstandort" },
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
    <main className="flex-1">
      <header className="sticky top-0 z-20 border-b border-white/10 bg-slate-950/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-3">
          <Link href="/" className="flex items-center gap-2 font-bold text-white">
            <span className="grid h-8 w-8 place-items-center rounded-lg bg-orange-500 text-sm">B</span>
            Bautackt
          </Link>
          <nav className="flex items-center gap-6 text-sm text-slate-300">
            <a href="#ablauf" className="hidden hover:text-white sm:inline">Ablauf</a>
            <a href="#offline" className="hidden hover:text-white sm:inline">Offline</a>
            <a href="#fragen" className="hidden hover:text-white sm:inline">Fragen</a>
            <Link href="/demo/" className="rounded-lg bg-white/10 px-4 py-2 font-semibold text-white hover:bg-white/20">
              Demo
            </Link>
          </nav>
        </div>
      </header>

      <section className="relative overflow-hidden bg-slate-950 text-white">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(249,115,22,0.25),transparent_55%)]" />
        <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:linear-gradient(to_bottom,black,transparent)]" />
        <div className="relative mx-auto grid max-w-6xl items-center gap-16 px-6 py-20 md:py-28 lg:grid-cols-[1.15fr_1fr]">
          <div>
            <p className="inline-flex items-center gap-2 rounded-full border border-orange-400/30 bg-orange-400/10 px-3 py-1 text-sm font-medium text-orange-300">
              <span className="h-1.5 w-1.5 rounded-full bg-orange-400" />
              Für SHK-Betriebe mit 1 bis 10 Leuten
            </p>
            <h1 className="mt-6 text-4xl font-bold leading-[1.1] tracking-tight md:text-6xl">
              Stempeln, Baustellenbericht, <span className="text-orange-400">E&#8209;Rechnung</span> in einer App.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
              Funktioniert auch im Heizungskeller ohne Netz. Auftrag in unter 60 Sekunden abschließen, Rechnung geht geprüft raus.
            </p>
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <DemoButton />
              <a href="#ablauf" className="px-2 py-4 text-center font-semibold text-slate-300 hover:text-white">
                So funktioniert&apos;s ↓
              </a>
            </div>
            <p className="mt-4 text-sm text-slate-400">2 Minuten im Browser, ohne Anmeldung. Danach kannst du dich auf die Warteliste setzen.</p>
          </div>
          <PhoneMockup />
        </div>
      </section>

      <section className="border-b border-slate-200 bg-white">
        <dl className="mx-auto grid max-w-6xl grid-cols-2 gap-y-8 px-6 py-10 md:grid-cols-4">
          {facts.map((f) => (
            <div key={f.label} className="flex flex-col text-center md:border-l md:border-slate-200 md:first:border-l-0">
              <dt className="order-2 mt-1 text-sm text-slate-500">{f.label}</dt>
              <dd className="text-xl font-bold text-slate-900 md:text-2xl">{f.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="ablauf" className="scroll-mt-16 mx-auto max-w-6xl px-6 py-24">
        <SectionLabel>Ablauf</SectionLabel>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Vom Einsatz zur Rechnung</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate-600">Ein durchgehender Weg ohne Zettel, ohne doppeltes Abtippen am Abend.</p>
        <ol className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="group relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:border-orange-300 hover:shadow-lg">
              <div className="flex items-center justify-between">
                <Icon className="h-11 w-11 rounded-xl bg-orange-50 p-2.5 text-orange-600">{s.icon}</Icon>
                <span className="text-4xl font-bold text-slate-100 group-hover:text-orange-100">{String(i + 1).padStart(2, "0")}</span>
              </div>
              <h3 className="mt-5 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 leading-relaxed text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="offline" className="scroll-mt-16 bg-slate-50">
        <div className="mx-auto max-w-6xl px-6 py-24">
          <SectionLabel>Zuverlässigkeit</SectionLabel>
          <h2 className="mt-3 max-w-2xl text-3xl font-bold tracking-tight md:text-4xl">Gebaut für den Keller, nicht fürs Büro</h2>
          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {promises.map((p) => (
              <div key={p.title}>
                <Icon className="h-11 w-11 rounded-xl bg-slate-900 p-2.5 text-orange-400">{p.icon}</Icon>
                <h3 className="mt-5 text-lg font-semibold">{p.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{p.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="px-6 py-24">
        <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl bg-slate-950 px-8 py-16 text-white md:px-16">
          <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(249,115,22,0.3),transparent_60%)]" />
          <div className="relative grid items-center gap-10 md:grid-cols-[1.5fr_1fr]">
            <div>
              <h2 className="text-3xl font-bold tracking-tight md:text-4xl">Erst ausprobieren, dann eintragen</h2>
              <p className="mt-4 text-lg leading-relaxed text-slate-300">
                Spiel einen Wartungsauftrag einmal komplett durch: einstempeln, Bericht mit Unterschrift, E-Rechnung. Wenn dir das gefällt, trägst du dich am Ende kostenlos auf die Warteliste ein.
              </p>
            </div>
            <div className="md:justify-self-end">
              <DemoButton />
              <p className="mt-3 text-center text-sm text-slate-400">Kostenlos · ohne Anmeldung</p>
            </div>
          </div>
        </div>
      </section>

      <section id="fragen" className="scroll-mt-16 mx-auto max-w-3xl px-6 pb-24">
        <SectionLabel>Fragen</SectionLabel>
        <h2 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">Häufige Fragen</h2>
        <div className="mt-10 divide-y divide-slate-200 border-y border-slate-200">
          {faqs.map((f) => (
            <details key={f.q} className="group py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold [&::-webkit-details-marker]:hidden">
                {f.q}
                <span className="text-xl text-orange-500 transition group-open:rotate-45" aria-hidden>+</span>
              </summary>
              <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
            </details>
          ))}
        </div>
        <p className="mt-8 text-slate-600">
          Noch etwas offen? Schreib mir direkt: <ContactLink label="" className="font-semibold text-orange-600 underline" />
        </p>
      </section>

      <footer className="border-t border-slate-200 bg-slate-50">
        <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <span>© Bautackt</span>
          <div className="flex flex-wrap gap-6">
            <ContactLink className="hover:text-slate-800" />
            <Link href="/impressum/" className="hover:text-slate-800">Impressum</Link>
            <Link href="/datenschutz/" className="hover:text-slate-800">Datenschutz</Link>
          </div>
        </div>
      </footer>
    </main>
  );
}

function DemoButton() {
  return (
    <Link
      href="/demo/"
      className="block rounded-xl bg-orange-500 px-7 py-4 text-center font-semibold text-white shadow-lg shadow-orange-500/30 transition hover:bg-orange-400"
    >
      Demo ausprobieren →
    </Link>
  );
}

function SectionLabel({ children }: { children: ReactNode }) {
  return <p className="text-sm font-semibold uppercase tracking-wider text-orange-600">{children}</p>;
}

function Icon({ children, className }: { children: ReactNode; className: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden>
      {children}
    </svg>
  );
}

// Static preview of the demo's timer screen; decorative only.
function PhoneMockup() {
  return (
    <div className="relative mx-auto hidden w-[280px] lg:block" aria-hidden>
      <div className="absolute -inset-10 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="relative rotate-2 overflow-hidden rounded-[2.5rem] border-[7px] border-slate-800 bg-white text-slate-900 shadow-2xl">
        <div className="flex items-center justify-between bg-slate-900 px-5 py-2 text-[11px] text-white">
          <span className="font-semibold">Bautackt</span>
          <span className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Offline · alles gespeichert
          </span>
        </div>
        <div className="flex h-[480px] flex-col p-5">
          <p className="text-xs text-slate-500">Familie Weber</p>
          <p className="font-bold">Wartung Gasbrennwertkessel</p>
          <div className="my-auto text-center">
            <p className="font-mono text-5xl font-bold tabular-nums">01:15</p>
            <p className="mt-2 flex items-center justify-center gap-1.5 text-xs text-slate-500">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-green-500" />
              Zeit läuft
            </p>
          </div>
          <div className="space-y-2 text-sm">
            <div className="rounded-xl border border-slate-200 px-4 py-3 text-center font-semibold">Pause</div>
            <div className="rounded-xl bg-orange-500 px-4 py-3 text-center font-semibold text-white">Ausstempeln & Bericht</div>
          </div>
        </div>
      </div>
      <div className="absolute -left-16 top-36 -rotate-3 rounded-xl bg-white px-4 py-3 text-xs text-slate-700 shadow-xl">
        <p className="font-semibold text-slate-900">Kein Empfang</p>
        <p>Wird lokal gespeichert</p>
      </div>
      <div className="absolute -right-10 bottom-28 rotate-3 rounded-xl bg-white px-4 py-3 text-xs text-slate-700 shadow-xl">
        <p className="flex items-center gap-1.5 font-semibold text-slate-900">
          <span className="text-green-600">✓</span> XRechnung geprüft
        </p>
        <p>bereit zum Versand</p>
      </div>
    </div>
  );
}
