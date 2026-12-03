import Link from "next/link";
import { ContactLink } from "./contact-link";

const steps = [
  { title: "Stempeln", text: "Ein Tipp beim Kunden, Zeit läuft pro Auftrag. Pause und Korrektur mit Protokoll." },
  { title: "Baustellenbericht", text: "Fotos, Notiz, verbautes Material, Unterschrift vom Kunden. Fertig als PDF." },
  { title: "E-Rechnung", text: "ZUGFeRD / XRechnung aus Zeit und Material, geprüft und per E-Mail raus." },
  { title: "DATEV-Export", text: "Sauberer Export für den Steuerberater, GoBD-konform archiviert." },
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
      <section className="bg-slate-900 text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <p className="text-sm font-semibold uppercase tracking-wide text-orange-400">Für SHK-Betriebe mit 1 bis 10 Leuten</p>
          <h1 className="mt-4 text-4xl font-bold leading-tight md:text-6xl">
            Stempeln, Baustellenbericht, E&#8209;Rechnung in einer App.
          </h1>
          <p className="mt-6 max-w-2xl text-lg text-slate-300">
            Funktioniert auch im Heizungskeller ohne Netz. Auftrag in unter 60 Sekunden abschließen, Rechnung geht geprüft raus.
          </p>
          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <DemoButton />
          </div>
          <p className="mt-4 text-sm text-slate-400">2 Minuten im Browser, ohne Anmeldung. Danach kannst du dich auf die Warteliste setzen.</p>
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-6 py-20">
        <h2 className="text-3xl font-bold">Vom Einsatz zur Rechnung</h2>
        <ol className="mt-10 grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <li key={s.title} className="rounded-xl border border-slate-200 p-6">
              <span className="text-sm font-bold text-orange-600">{i + 1}</span>
              <h3 className="mt-2 text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-slate-600">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="bg-slate-50">
        <div className="mx-auto max-w-5xl px-6 py-20">
          <h2 className="text-3xl font-bold">Erst ausprobieren, dann eintragen</h2>
          <p className="mt-4 max-w-2xl text-lg text-slate-600">
            Spiel einen Wartungsauftrag einmal komplett durch: einstempeln, Bericht mit Unterschrift, E-Rechnung. Wenn dir das gefällt, trägst du dich am Ende kostenlos auf die Warteliste ein.
          </p>
          <div className="mt-8 max-w-xs">
            <DemoButton />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-3xl font-bold">Fragen</h2>
        <p className="mt-4 text-slate-600">
          Noch etwas offen? Schreib mir direkt: <ContactLink label="" className="font-semibold text-orange-600 underline" />
        </p>
        <dl className="mt-8 space-y-6">
          {faqs.map((f) => (
            <div key={f.q}>
              <dt className="font-semibold">{f.q}</dt>
              <dd className="mt-1 text-slate-600">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <footer className="border-t border-slate-200">
        <div className="mx-auto flex max-w-5xl gap-6 px-6 py-8 text-sm text-slate-500">
          <span>© Bautackt</span>
          <ContactLink />
          <Link href="/impressum/">Impressum</Link>
          <Link href="/datenschutz/">Datenschutz</Link>
        </div>
      </footer>
    </main>
  );
}

function DemoButton() {
  return (
    <Link href="/demo/" className="block rounded-lg bg-orange-500 px-6 py-4 text-center font-semibold text-white hover:bg-orange-600">
      Demo ausprobieren
    </Link>
  );
}
