import type { Metadata } from "next";
import { DemoPhone } from "./demo-phone";
import { Footer, Header } from "../chrome";

export const metadata: Metadata = { title: "Demo: Bautackt" };

const steps = ["Auftrag antippen und einstempeln", "Ausstempeln, Fotos und Unterschrift", "Geprüfte E-Rechnung senden"];

export default function DemoPage() {
  return (
    <>
      <Header cta={false} />
      <main className="flex-1 bg-ink text-white">
        {/* Phones: headline, phone, then instructions. Desktop: instructions left, phone right. */}
        <div className="mx-auto grid max-w-6xl items-start gap-x-16 gap-y-10 px-5 py-12 md:px-8 md:py-16 lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[auto_1fr]">
          <div className="lg:pt-8">
            <h1 className="text-4xl font-extrabold leading-[1.05] tracking-[-0.025em] md:text-6xl">Spiel einen Auftrag durch.</h1>
            <p className="mt-5 max-w-lg text-lg leading-relaxed text-mute">
              Du bist heute bei Familie Weber, Wartung am Gasbrennwertkessel. Im Keller hat das Handy kein Netz.
            </p>
          </div>
          <div className="flex justify-center bg-ink-3 px-4 py-8 sm:px-10 lg:col-start-2 lg:row-span-2 lg:row-start-1">
            <DemoPhone />
          </div>
          <div>
            <ol className="max-w-lg border-t-4 border-signal">
              {steps.map((s, i) => (
                <li key={s} className="flex items-baseline gap-4 border-b border-steel py-4">
                  <span className="text-sm font-bold tabular-nums text-signal">{i + 1}</span>
                  <span className="text-lg font-semibold">{s}</span>
                </li>
              ))}
            </ol>
            <p className="mt-6 max-w-lg leading-relaxed text-mute">
              Oben im Handy siehst du, was nur auf dem Gerät liegt und noch nicht im Büro angekommen ist.
            </p>
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-mute">
              Klickbarer Prototyp mit Beispieldaten. Zeitraffer: 1 Sekunde = 1 Minute. Es wird nichts gespeichert oder versendet. Am Ende kannst du dich auf die Warteliste setzen.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
