"use client";

import { useActionState } from "react";
import Link from "next/link";
import { SIZES, TRADES } from "@/lib/config";
import { signup, type SignupState } from "./actions";

export function WaitlistForm() {
  const [state, action, pending] = useActionState<SignupState, FormData>(signup, { status: "idle" });

  if (state.status === "ok") {
    return (
      <div role="status" className="rounded-xl bg-green-50 p-4 text-sm text-green-900">
        <p className="font-semibold">Fast geschafft.</p>
        <p className="mt-1">Wir haben dir eine E-Mail geschickt. Klick auf den Link darin, dann stehst du auf der Warteliste.</p>
      </div>
    );
  }

  const field = "mt-1 w-full rounded-lg border border-slate-300 bg-white p-2.5 text-sm";
  return (
    <form action={action} className="space-y-3 text-left">
      <label className="block text-sm font-semibold">
        E-Mail
        <input name="email" type="email" required autoComplete="email" className={field} />
      </label>
      <div className="grid grid-cols-2 gap-3">
        <label className="block text-sm font-semibold">
          Gewerk <span className="font-normal text-slate-500">(optional)</span>
          <select name="trade" defaultValue="" className={field}>
            <option value="">Bitte wählen</option>
            {TRADES.map((t) => <option key={t}>{t}</option>)}
          </select>
        </label>
        <label className="block text-sm font-semibold">
          Mitarbeiter <span className="font-normal text-slate-500">(optional)</span>
          <select name="size" defaultValue="" className={field}>
            <option value="">Bitte wählen</option>
            {SIZES.map((s) => <option key={s}>{s}</option>)}
          </select>
        </label>
      </div>
      {/* Honeypot: hidden from people, bots fill it. */}
      <input name="website" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />
      {state.status === "error" && <p role="alert" className="text-sm text-red-700">{state.message}</p>}
      <button disabled={pending} className="w-full rounded-xl bg-orange-500 py-3.5 font-bold text-white hover:bg-orange-600 disabled:opacity-50">
        {pending ? "Wird gesendet …" : "Auf die Warteliste"}
      </button>
      <p className="text-xs text-slate-500">
        Kostenlos und unverbindlich. Du bekommst eine Bestätigungs-E-Mail. Details in der{" "}
        <Link href="/datenschutz/" className="underline">Datenschutzerklärung</Link>.
      </p>
    </form>
  );
}
