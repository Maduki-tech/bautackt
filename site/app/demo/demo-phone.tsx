"use client";

import { useEffect, useRef, useState } from "react";
import { WaitlistForm } from "../waitlist-form";

type Screen = "jobs" | "timer" | "report" | "invoice" | "sent";

const RATE_CENTS = 6800; // demo hourly rate
const VAT = 0.19; // demo value; in the real app the user enters the tax rate
const JOB = { customer: "Familie Weber", address: "Lindenstr. 12, Kassel", task: "Wartung Gasbrennwertkessel" };

type Material = { name: string; qty: number; priceCents: number };
const INITIAL_MATERIALS: Material[] = [
  { name: "Dichtungssatz Brenner", qty: 1, priceCents: 1890 },
  { name: "Zündelektrode", qty: 1, priceCents: 2450 },
];

const euro = (cents: number) => (cents / 100).toLocaleString("de-DE", { style: "currency", currency: "EUR" });

// Labor billed in started quarter hours, minimum one quarter.
function billableQuarters(minutes: number) {
  return Math.max(1, Math.ceil(minutes / 15));
}

export function DemoPhone() {
  const [screen, setScreen] = useState<Screen>("jobs");
  const [minutes, setMinutes] = useState(0);
  const [running, setRunning] = useState(false);
  const [photos, setPhotos] = useState(0);
  const [note, setNote] = useState("Brenner gereinigt, Dichtungen und Zündelektrode getauscht, Abgasmessung i. O.");
  const [materials] = useState(INITIAL_MATERIALS);
  const [signed, setSigned] = useState(false);
  const [pending, setPending] = useState(0); // records waiting for sync

  useEffect(() => {
    if (!running) return;
    const id = setInterval(() => setMinutes((m) => m + 1), 1000);
    return () => clearInterval(id);
  }, [running]);

  const quarters = billableQuarters(minutes);
  const laborCents = (quarters * RATE_CENTS) / 4;
  const materialCents = materials.reduce((s, m) => s + m.qty * m.priceCents, 0);
  const netCents = laborCents + materialCents;
  const vatCents = Math.round(netCents * VAT);

  const save = (next: Screen) => {
    setPending((p) => p + 1);
    setScreen(next);
  };

  return (
    <div className="w-[360px] overflow-hidden rounded-[2.5rem] border-8 border-slate-900 bg-white shadow-2xl">
      <div className="flex items-center justify-between bg-slate-900 px-5 py-2 text-xs text-white">
        <span className="font-semibold">Bautackt</span>
        <span className="flex items-center gap-1.5">
          <span className="h-2 w-2 rounded-full bg-amber-400" />
          {pending === 0 ? "Offline · alles gespeichert" : `Offline · ${pending} wartet auf Sync`}
        </span>
      </div>

      <div className="flex h-[640px] flex-col p-5">
        {screen === "jobs" && (
          <>
            <h2 className="text-xl font-bold">Heute</h2>
            <button onClick={() => setScreen("timer")} className="mt-4 rounded-xl border-2 border-orange-500 p-4 text-left">
              <p className="text-xs font-semibold text-orange-600">08:00 · Nächster Auftrag</p>
              <p className="mt-1 font-semibold">{JOB.task}</p>
              <p className="text-sm text-slate-500">{JOB.customer}, {JOB.address}</p>
            </button>
            <div className="mt-3 rounded-xl border border-slate-200 p-4 text-slate-400">
              <p className="text-xs font-semibold">13:30</p>
              <p className="mt-1 font-semibold">Thermostatventile tauschen</p>
              <p className="text-sm">Hr. Schäfer, Am Markt 3</p>
            </div>
          </>
        )}

        {screen === "timer" && (
          <>
            <p className="text-sm text-slate-500">{JOB.customer}</p>
            <h2 className="text-xl font-bold">{JOB.task}</h2>
            <div className="my-auto text-center">
              <p className="font-mono text-6xl font-bold tabular-nums">
                {String(Math.floor(minutes / 60)).padStart(2, "0")}:{String(minutes % 60).padStart(2, "0")}
              </p>
              <p className="mt-2 text-sm text-slate-500">{running ? "Zeit läuft" : minutes ? "Pausiert" : "Bereit"}</p>
            </div>
            {!running ? (
              <button
                onClick={() => {
                  setRunning(true);
                  setPending((p) => p + 1);
                }}
                className="rounded-xl bg-green-600 py-5 text-lg font-bold text-white"
              >
                {minutes ? "Weiter" : "Einstempeln"}
              </button>
            ) : (
              <button onClick={() => setRunning(false)} className="rounded-xl bg-amber-500 py-5 text-lg font-bold text-white">
                Pause
              </button>
            )}
            <button
              disabled={minutes === 0}
              onClick={() => {
                setRunning(false);
                save("report");
              }}
              className="mt-3 rounded-xl border-2 border-slate-900 py-4 font-bold disabled:opacity-30"
            >
              Ausstempeln & Bericht
            </button>
          </>
        )}

        {screen === "report" && (
          <>
            <h2 className="text-xl font-bold">Baustellenbericht</h2>
            <div className="mt-3 flex gap-2">
              {Array.from({ length: photos }, (_, i) => (
                <div key={i} className="flex h-16 w-16 items-center justify-center rounded-lg bg-slate-300 text-xs text-slate-600">
                  Foto {i + 1}
                </div>
              ))}
              {photos < 3 && (
                <button onClick={() => setPhotos((p) => p + 1)} className="h-16 w-16 rounded-lg border-2 border-dashed border-slate-300 text-2xl text-slate-400">
                  +
                </button>
              )}
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="mt-3 rounded-lg border border-slate-300 p-2 text-sm"
              aria-label="Notiz"
            />
            <p className="mt-3 text-sm font-semibold">Material</p>
            <ul className="text-sm text-slate-600">
              {materials.map((m) => (
                <li key={m.name} className="flex justify-between">
                  <span>{m.qty}× {m.name}</span>
                  <span>{euro(m.qty * m.priceCents)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm font-semibold">Unterschrift Kunde</p>
            <SignaturePad onSign={() => setSigned(true)} />
            <button
              disabled={!signed}
              onClick={() => save("invoice")}
              className="mt-auto rounded-xl bg-slate-900 py-4 font-bold text-white disabled:opacity-30"
            >
              Bericht abschließen
            </button>
          </>
        )}

        {screen === "invoice" && (
          <>
            <h2 className="text-xl font-bold">E-Rechnung</h2>
            <p className="text-sm text-slate-500">an {JOB.customer}</p>
            <div className="mt-4 space-y-1 rounded-xl bg-slate-50 p-4 text-sm">
              <Row label={`Arbeitszeit ${(quarters / 4).toLocaleString("de-DE")} h × ${euro(RATE_CENTS)}`} value={euro(laborCents)} />
              {materials.map((m) => (
                <Row key={m.name} label={`${m.qty}× ${m.name}`} value={euro(m.qty * m.priceCents)} />
              ))}
              <hr className="my-2" />
              <Row label="Netto" value={euro(netCents)} />
              <Row label="MwSt. 19 %" value={euro(vatCents)} />
              <Row label="Gesamt" value={euro(netCents + vatCents)} bold />
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-lg bg-green-50 p-3 text-sm text-green-800">
              <span className="text-lg">✓</span> ZUGFeRD 2.3 (EN 16931) geprüft, gültig
            </div>
            <p className="mt-2 text-xs text-slate-500">Bericht-PDF mit Fotos und Unterschrift hängt an.</p>
            <button onClick={() => save("sent")} className="mt-auto rounded-xl bg-orange-500 py-4 font-bold text-white">
              Per E-Mail senden
            </button>
          </>
        )}

        {screen === "sent" && (
          <div className="my-auto overflow-y-auto text-center">
            <p className="text-4xl">✓</p>
            <h2 className="mt-2 text-xl font-bold">Auftrag abgeschlossen</h2>
            <p className="mt-2 text-sm text-slate-500">
              Rechnung liegt im Postausgang und geht raus, sobald das Handy wieder Netz hat. Für den Steuerberater ist sie im DATEV-Export.
            </p>
            <div className="mt-6 border-t border-slate-200 pt-5">
              <p className="font-semibold">So soll es bei dir laufen?</p>
              <p className="mt-1 mb-4 text-sm text-slate-500">Trag dich ein, wir melden uns zum Start.</p>
              <WaitlistForm />
            </div>
            <button
              onClick={() => {
                setScreen("jobs");
                setMinutes(0);
                setPhotos(0);
                setSigned(false);
                setPending(0);
              }}
              className="mt-4 text-sm font-semibold text-orange-600"
            >
              Demo neu starten
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function Row({ label, value, bold }: { label: string; value: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between gap-4 ${bold ? "font-bold" : ""}`}>
      <span>{label}</span>
      <span className="whitespace-nowrap">{value}</span>
    </div>
  );
}

function SignaturePad({ onSign }: { onSign: () => void }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);

  const point = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    return [e.clientX - r.left, e.clientY - r.top] as const;
  };

  return (
    <canvas
      ref={ref}
      width={304}
      height={90}
      aria-label="Unterschriftenfeld"
      className="mt-1 touch-none rounded-lg border border-slate-300 bg-slate-50"
      onPointerDown={(e) => {
        const ctx = ref.current?.getContext("2d");
        if (!ctx) return;
        drawing.current = true;
        ctx.lineWidth = 2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(...point(e));
      }}
      onPointerMove={(e) => {
        if (!drawing.current) return;
        const ctx = ref.current!.getContext("2d")!;
        ctx.lineTo(...point(e));
        ctx.stroke();
        onSign();
      }}
      onPointerUp={() => (drawing.current = false)}
      onPointerLeave={() => (drawing.current = false)}
    />
  );
}
