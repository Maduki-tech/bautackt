import type { Metadata } from "next";
import Link from "next/link";
import { DemoPhone } from "./demo-phone";

export const metadata: Metadata = { title: "Demo: Bautackt" };

export default function DemoPage() {
  return (
    <main className="flex flex-1 flex-col items-center bg-slate-100 px-4 py-10">
      <Link href="/" className="mb-6 text-sm text-slate-500 hover:text-slate-800">← Zurück zur Startseite</Link>
      <DemoPhone />
      <p className="mt-6 max-w-sm text-center text-sm text-slate-500">
        Klickbarer Prototyp. Zeitraffer: 1 Sekunde = 1 Minute. Es werden keine Daten gespeichert oder versendet.
      </p>
    </main>
  );
}
