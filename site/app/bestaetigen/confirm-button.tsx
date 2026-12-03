"use client";

import { useActionState } from "react";
import Link from "next/link";
import { confirm } from "../actions";

// Confirming needs a click, so mail scanners that open the link don't confirm on their own.
export function ConfirmButton({ token }: { token: string }) {
  const [done, action, pending] = useActionState(confirm, null);

  if (done !== null) {
    return (
      <div className="mt-6">
        <p className="text-slate-600">
          {done ? "Danke, du stehst auf der Warteliste. Wir melden uns, sobald Bautackt startet." : "Dieser Link ist ungültig oder wurde schon benutzt."}
        </p>
        <Link href="/" className="mt-8 inline-block text-orange-600">← Zur Startseite</Link>
      </div>
    );
  }
  return (
    <form action={action} className="mt-6">
      <input type="hidden" name="token" value={token} />
      <button disabled={pending} className="rounded-xl bg-orange-500 px-6 py-3.5 font-bold text-white hover:bg-orange-600 disabled:opacity-50">
        Anmeldung bestätigen
      </button>
    </form>
  );
}
