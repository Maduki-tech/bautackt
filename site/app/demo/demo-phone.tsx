"use client";

import { useEffect, useRef, useState } from "react";
import { WaitlistForm } from "../waitlist-form";
import { Check, buttonClass } from "../chrome";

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

// `preview`: a still picture for the landing hero, mid-job and offline. Not interactive; /demo/ is the only playable demo.
export function DemoPhone({ preview = false }: { preview?: boolean }) {
  const [screen, setScreen] = useState<Screen>(preview ? "timer" : "jobs");
  const [minutes, setMinutes] = useState(preview ? 74 : 0);
  const [running, setRunning] = useState(preview);
  const [photos, setPhotos] = useState(0);
  const [note, setNote] = useState("Brenner gereinigt, Dichtungen und Zündelektrode getauscht, Abgasmessung i. O.");
  const [materials] = useState(INITIAL_MATERIALS);
  const [signed, setSigned] = useState(false);
  const [pending, setPending] = useState(preview ? 1 : 0); // records waiting for sync

  useEffect(() => {
    if (!running || preview) return;
    const id = setInterval(() => setMinutes((m) => m + 1), 1000);
    return () => clearInterval(id);
  }, [running, preview]);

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
    <div
      {...(preview && { inert: true, role: "img", "aria-label": "Vorschau der App: laufender Auftrag, offline lokal gesichert" })}
      className="w-full max-w-[360px] overflow-hidden rounded-[2.25rem] border-[7px] border-black bg-white text-ink shadow-[0_2px_4px_rgb(0_0_0/0.3),0_32px_60px_-28px_rgb(0_0_0/0.7)]"
    >
      <div className="flex items-center justify-between bg-ink px-5 py-2 text-xs font-semibold text-white">
        <span className="font-extrabold uppercase tracking-[0.04em]">Bautackt</span>
        <span className="flex items-center gap-1.5 whitespace-nowrap" aria-live="polite">
          <span className="h-2 w-2 rounded-full bg-mute" />
          {pending === 0 ? "Offline · alles gespeichert" : `Offline · ${pending} lokal gesichert`}
        </span>
      </div>

      <div className={`flex flex-col overflow-y-auto p-5 ${preview ? "h-[400px] lg:h-[500px]" : "h-[640px]"}`}>
        {screen === "jobs" && (
          <>
            <h2 className="text-2xl font-extrabold tracking-[-0.01em]">Heute</h2>
            <button onClick={() => setScreen("timer")} className="mt-4 rounded-ui border-2 border-signal p-4 text-left transition-colors hover:bg-signal/5">
              <p className="text-xs font-bold uppercase tracking-[0.06em] text-signal">08:00 · Nächster Auftrag · antippen</p>
              <p className="mt-1 text-lg font-bold leading-tight">{JOB.task}</p>
              <p className="text-sm text-soft">{JOB.customer}, {JOB.address}</p>
            </button>
            <div className="mt-3 rounded-ui border border-line p-4 text-soft">
              <p className="text-xs font-bold uppercase tracking-[0.06em]">13:30</p>
              <p className="mt-1 text-lg font-bold leading-tight">Thermostatventile tauschen</p>
              <p className="text-sm">Hr. Schäfer, Am Markt 3</p>
            </div>
          </>
        )}

        {screen === "timer" && (
          <>
            <p className="text-sm text-soft">{JOB.customer}</p>
            {preview ? (
              <p className="text-xl font-extrabold leading-tight">{JOB.task}</p>
            ) : (
              <h2 className="text-xl font-extrabold leading-tight">{JOB.task}</h2>
            )}
            <div className="my-auto text-center">
              <p className="text-7xl font-extrabold tracking-[-0.03em] tabular-nums">
                {String(Math.floor(minutes / 60)).padStart(2, "0")}:{String(minutes % 60).padStart(2, "0")}
              </p>
              <p className="mt-2 text-sm font-semibold text-soft">{running ? "Zeit läuft" : minutes ? "Pausiert" : "Bereit"}</p>
            </div>
            {preview && (
                <p className="mb-4 flex items-center gap-2 rounded-ui-sm bg-ink px-3 py-2.5 text-base font-bold text-white">
                  <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-mute" />
                  Kein Netz · Einstempeln lokal gesichert
                </p>
            )}
            {!running ? (
              <button
                onClick={() => {
                  setRunning(true);
                  setPending((p) => p + 1);
                }}
                className="rounded-ui bg-ok py-5 text-lg font-bold text-white hover:brightness-110"
              >
                {minutes ? "Weiter" : "Einstempeln"}
              </button>
            ) : (
              <button onClick={() => setRunning(false)} className="rounded-ui border-2 border-ink py-5 text-lg font-bold hover:bg-ink hover:text-white">
                Pause
              </button>
            )}
            <button
              disabled={minutes === 0}
              onClick={() => {
                setRunning(false);
                save("report");
              }}
              className="mt-3 rounded-ui border-2 border-ink py-4 font-bold hover:bg-ink hover:text-white disabled:pointer-events-none disabled:opacity-30"
            >
              Ausstempeln & Bericht
            </button>
          </>
        )}

        {screen === "report" && (
          <>
            <h2 className="text-xl font-extrabold">Baustellenbericht</h2>
            <div className="mt-3 flex gap-2">
              {Array.from({ length: photos }, (_, i) => (
                <div key={i} className="flex h-16 w-16 items-center justify-center rounded-ui-sm bg-shop text-xs font-semibold text-soft">
                  Foto {i + 1}
                </div>
              ))}
              {photos < 3 && (
                <button onClick={() => setPhotos((p) => p + 1)} aria-label="Foto hinzufügen" className="h-16 w-16 rounded-ui-sm border-2 border-dashed border-line text-2xl text-soft hover:border-ink hover:text-ink">
                  <svg viewBox="0 0 24 24" className="mx-auto h-6 w-6" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden><path d="M12 4v16M4 12h16" /></svg>
                </button>
              )}
            </div>
            <textarea
              value={note}
              onChange={(e) => setNote(e.target.value)}
              rows={3}
              className="mt-3 rounded-ui border border-line bg-white p-2 text-sm focus:border-ink focus:outline-none"
              aria-label="Notiz"
            />
            <p className="mt-3 text-sm font-bold">Material</p>
            <ul className="text-sm text-soft">
              {materials.map((m) => (
                <li key={m.name} className="flex justify-between">
                  <span>{m.qty}× {m.name}</span>
                  <span className="tabular-nums">{euro(m.qty * m.priceCents)}</span>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm font-bold">Unterschrift Kunde {!signed && <span className="font-normal text-soft">(mit Maus oder Finger)</span>}</p>
            <SignaturePad onSign={() => setSigned(true)} />
            <button
              disabled={!signed}
              onClick={() => save("invoice")}
              className="mt-4 shrink-0 rounded-ui bg-ink py-4 font-bold text-white hover:bg-black disabled:opacity-30"
            >
              Bericht abschließen
            </button>
          </>
        )}

        {screen === "invoice" && (
          <>
            <h2 className="text-xl font-extrabold">E-Rechnung</h2>
            <p className="text-sm text-soft">an {JOB.customer}</p>
            <div className="mt-4 space-y-1 rounded-ui bg-shop p-4 text-sm tabular-nums">
              <Row label={`Arbeitszeit ${(quarters / 4).toLocaleString("de-DE")} h × ${euro(RATE_CENTS)}`} value={euro(laborCents)} />
              {materials.map((m) => (
                <Row key={m.name} label={`${m.qty}× ${m.name}`} value={euro(m.qty * m.priceCents)} />
              ))}
              <hr className="my-2 border-line" />
              <Row label="Netto" value={euro(netCents)} />
              <Row label="MwSt. 19 %" value={euro(vatCents)} />
              <Row label="Gesamt" value={euro(netCents + vatCents)} bold />
            </div>
            <div className="mt-4 flex items-center gap-2 rounded-ui bg-ok p-3 text-sm font-semibold text-white">
              <Check className="h-5 w-5 shrink-0" /> ZUGFeRD 2.3 (EN 16931) geprüft, gültig
            </div>
            <p className="mt-2 text-xs text-soft">Bericht-PDF mit Fotos und Unterschrift hängt an.</p>
            <button onClick={() => save("sent")} className={`${buttonClass} mt-auto py-4`}>
              Per E-Mail senden
            </button>
          </>
        )}

        {screen === "sent" && (
          <div className="my-auto text-center">
            <Check className="mx-auto h-11 w-11 text-ok" />
            <h2 className="mt-1 text-xl font-extrabold">Auftrag erledigt</h2>
            <p className="mt-2 text-sm text-soft">
              Rechnung liegt im Postausgang und geht raus, sobald das Handy wieder Netz hat. Für den Steuerberater ist sie im DATEV-Export.
            </p>
            <div className="mt-5 border-t-4 border-ink pt-4">
              <p className="text-lg font-extrabold leading-tight">So soll es bei dir laufen?</p>
              <p className="mt-1 mb-4 text-sm text-soft">Trag dich ein, wir melden uns zum Start.</p>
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
              className="mt-4 text-sm font-semibold text-soft underline underline-offset-4 hover:text-ink"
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
    // The canvas can render narrower than its 304px bitmap on small phones; map back to bitmap pixels.
    const k = e.currentTarget.width / r.width;
    return [(e.clientX - r.left) * k, (e.clientY - r.top) * k] as const;
  };

  return (
    <canvas
      ref={ref}
      width={304}
      height={90}
      aria-label="Unterschriftenfeld"
      className="mt-1 w-full shrink-0 touch-none rounded-ui border border-line bg-white"
      onPointerDown={(e) => {
        const ctx = ref.current?.getContext("2d");
        if (!ctx) return;
        drawing.current = true;
        ctx.lineWidth = 2.2;
        ctx.strokeStyle = "#16191c";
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
