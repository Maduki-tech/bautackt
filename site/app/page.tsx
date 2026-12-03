import Link from "next/link";

// Stripe Payment Link for the €49 refundable deposit, set at build time.
const DEPOSIT_URL = process.env.NEXT_PUBLIC_STRIPE_DEPOSIT_URL;

const steps = [
  { title: "Stempeln", text: "Ein Tipp beim Kunden, Zeit läuft pro Auftrag. Pause und Korrektur mit Protokoll." },
  { title: "Baustellenbericht", text: "Fotos, Notiz, verbautes Material, Unterschrift vom Kunden. Fertig als PDF." },
  { title: "E-Rechnung", text: "ZUGFeRD / XRechnung aus Zeit und Material, geprüft und per E-Mail raus." },
  { title: "DATEV-Export", text: "Sauberer Export für den Steuerberater, GoBD-konform archiviert." },
];

const faqs = [
  {
    q: "Was passiert mit meinen 49 €?",
    a: "Die Anzahlung sichert dir den Gründerpreis. Du bekommst sie jederzeit vor dem Start zu 100 % zurück, ohne Begründung. Kommt die App nicht, erstatten wir automatisch.",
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
            <DepositButton />
            <Link
              href="/demo/"
              className="rounded-lg border border-slate-600 px-6 py-4 text-center font-semibold hover:bg-slate-800"
            >
              Demo ausprobieren
            </Link>
          </div>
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
          <h2 className="text-3xl font-bold">Gründerpreis</h2>
          <div className="mt-8 max-w-md rounded-2xl border-2 border-orange-500 bg-white p-8">
            <p className="text-4xl font-bold">
              29 €<span className="text-lg font-normal text-slate-500"> / Monat</span>
            </p>
            <p className="mt-1 text-slate-600">+ 7 € pro Mitarbeiter</p>
            <ul className="mt-6 space-y-2 text-slate-700">
              <li>✓ Preis 24 Monate garantiert</li>
              <li>✓ Persönliche Einrichtung per Telefon oder WhatsApp</li>
              <li>✓ 49 € Anzahlung, 100 % erstattbar</li>
            </ul>
            <div className="mt-8">
              <DepositButton />
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-6 py-20">
        <h2 className="text-3xl font-bold">Fragen</h2>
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
          <Link href="/impressum/">Impressum</Link>
          <Link href="/datenschutz/">Datenschutz</Link>
        </div>
      </footer>
    </main>
  );
}

function DepositButton() {
  if (!DEPOSIT_URL) {
    return (
      <span className="block rounded-lg bg-slate-400 px-6 py-4 text-center font-semibold text-white">
        Anzahlung bald verfügbar
      </span>
    );
  }
  return (
    <a
      href={DEPOSIT_URL}
      className="block rounded-lg bg-orange-500 px-6 py-4 text-center font-semibold text-white hover:bg-orange-600"
    >
      Gründerplatz sichern (49 €, erstattbar)
    </a>
  );
}
