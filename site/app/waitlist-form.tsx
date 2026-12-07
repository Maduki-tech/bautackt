"use client";

import { useActionState, useId } from "react";
import Link from "next/link";
import { SIZES, TRADES } from "@/lib/config";
import { Check, buttonClass } from "./chrome";
import { signup, type SignupState } from "./actions";

export function WaitlistForm() {
  const [state, action, pending] = useActionState<SignupState, FormData>(signup, { status: "idle" });

  if (state.status === "ok") {
    return (
      <div role="status" className="rounded-ui bg-ok p-4 text-left text-sm text-white">
        <p className="text-base font-bold">Fast geschafft.</p>
        <p className="mt-1">Wir haben dir eine E-Mail geschickt. Klick auf den Link darin, dann stehst du auf der Warteliste.</p>
      </div>
    );
  }

  const field = "mt-1 w-full rounded-ui border border-line bg-white p-2.5 text-base font-normal hover:border-soft focus:border-ink focus:outline-none";
  const label = "block text-sm font-bold";
  return (
    <form action={action} className="space-y-3 text-left">
      <label className={label}>
        E-Mail
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className={label}>
          Gewerk <span className="font-normal text-soft">(optional)</span>
          <select name="trade" defaultValue="" className={field}>
            <option value="">Bitte wählen</option>
            {TRADES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className={label}>
          Mitarbeiter <span className="font-normal text-soft">(optional)</span>
          <select name="size" defaultValue="" className={field}>
            <option value="">Bitte wählen</option>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>
      {/* Honeypot: hidden from people, bots fill it. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      <label className="flex items-start gap-2.5 text-xs leading-relaxed text-soft">
        <input
          name="consent"
          type="checkbox"
          required
          className="mt-0.5 h-4 w-4 shrink-0 rounded-ui-sm border-line accent-signal"
        />
        <span>
          Ich willige ein, dass Bautackt meine Angaben speichert und mich per E-Mail über den Start von Bautackt
          informiert. Die{" "}
          <Link href="/datenschutz/" className="text-ink underline underline-offset-2">
            Datenschutzerklärung
          </Link>{" "}
          habe ich zur Kenntnis genommen. Diese Einwilligung kann ich jederzeit widerrufen.
        </span>
      </label>
      {state.status === "error" && <p role="alert" className="rounded-ui-sm border-2 border-signal bg-white p-2 text-sm font-medium text-signal-dark">{state.message}</p>}
      <button disabled={pending} className={`${buttonClass} w-full py-3.5`}>
        {pending ? "Wird gesendet …" : "Auf die Warteliste"}
      </button>
      <p className="text-xs text-soft">
        Kostenlos und unverbindlich. Du bekommst eine Bestätigungs-E-Mail.
      </p>
    </form>
  );
}

/** Single-field instant waitlist signup for landing page, blog index, and article CTAs. */
export function WaitlistInline({ surface = "light" }: { surface?: "light" | "signal" }) {
  const [state, action, pending] = useActionState<SignupState, FormData>(signup, { status: "idle" });
  const inputId = useId();
  const onSignal = surface === "signal";

  if (state.status === "ok") {
    return (
      <div
        role="status"
        className={`rounded-ui p-4 text-left text-sm text-white ${onSignal ? "bg-ink" : "bg-ok"}`}
      >
        <p className="flex items-center gap-2 text-base font-bold">
          <Check className={`h-4 w-4 shrink-0 ${onSignal ? "text-ok" : "text-white"}`} />
          Fast geschafft.
        </p>
        <p className="mt-1">
          Wir haben dir eine E-Mail geschickt. Klick auf den Link darin, dann stehst du auf der Warteliste.
        </p>
      </div>
    );
  }

  const inputClass = onSignal
    ? "min-w-0 flex-1 rounded-ui border-2 border-transparent bg-white px-4 py-3.5 text-base text-ink placeholder:text-soft focus:border-ink focus:outline-none"
    : "min-w-0 flex-1 rounded-ui border border-line bg-white px-4 py-3.5 text-base text-ink placeholder:text-soft hover:border-soft focus:border-ink focus:outline-none";

  const submitClass = onSignal
    ? "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-ui bg-ink px-6 py-3.5 text-base font-bold text-white transition-colors hover:bg-black active:bg-black disabled:cursor-not-allowed disabled:opacity-50"
    : `${buttonClass} shrink-0 whitespace-nowrap px-6 py-3.5 text-base`;

  return (
    <form action={action} className="w-full text-left">
      <div className="flex flex-col gap-3 sm:flex-row">
        <label htmlFor={inputId} className="sr-only">
          E-Mail-Adresse
        </label>
        <input
          id={inputId}
          name="email"
          type="email"
          required
          autoComplete="email"
          placeholder="name@betrieb.de"
          className={inputClass}
        />
        {/* Honeypot: hidden from people, bots fill it. */}
        <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
        <button type="submit" disabled={pending} className={submitClass}>
          {pending ? "Wird gesendet …" : "Auf die Warteliste"}
        </button>
      </div>
      <label className={`mt-3 flex items-start gap-2.5 text-xs leading-relaxed ${onSignal ? "text-white/95" : "text-soft"}`}>
        <input
          name="consent"
          type="checkbox"
          required
          className={`mt-0.5 h-4 w-4 shrink-0 rounded-ui-sm ${onSignal ? "accent-ink" : "border-line accent-signal"}`}
        />
        <span>
          Ich willige ein, dass Bautackt meine Angaben speichert und mich per E-Mail über den Start von Bautackt
          informiert. Die{" "}
          <Link href="/datenschutz/" className="underline underline-offset-2">
            Datenschutzerklärung
          </Link>{" "}
          habe ich zur Kenntnis genommen. Diese Einwilligung kann ich jederzeit widerrufen.
        </span>
      </label>
      {state.status === "error" && (
        <p
          role="alert"
          className={
            onSignal
              ? "mt-3 rounded-ui-sm bg-ink px-3 py-2 text-sm font-medium text-white"
              : "mt-3 rounded-ui-sm border-2 border-signal bg-white px-3 py-2 text-sm font-medium text-signal-dark"
          }
        >
          {state.message}
        </p>
      )}
      <p className={`mt-2 text-xs ${onSignal ? "text-white/90" : "text-soft"}`}>
        Kostenlos und unverbindlich. Du bekommst eine Bestätigungs-E-Mail.
      </p>
    </form>
  );
}
