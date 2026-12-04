"use client";

import { useActionState } from "react";
import Link from "next/link";
import { SIZES, TRADES } from "@/lib/config";
import { buttonClass } from "./chrome";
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
      {state.status === "error" && <p role="alert" className="rounded-ui-sm border-2 border-signal bg-white p-2 text-sm font-medium text-signal-dark">{state.message}</p>}
      <button disabled={pending} className={`${buttonClass} w-full py-3.5`}>
        {pending ? "Wird gesendet …" : "Auf die Warteliste"}
      </button>
      <p className="text-xs text-soft">
        Kostenlos und unverbindlich. Du bekommst eine Bestätigungs-E-Mail. Details in der{" "}
        <Link href="/datenschutz/" className="underline">Datenschutzerklärung</Link>.
      </p>
    </form>
  );
}
