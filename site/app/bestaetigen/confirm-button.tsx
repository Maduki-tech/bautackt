"use client";

import { useActionState } from "react";
import Link from "next/link";
import { confirm } from "../actions";
import { buttonClass } from "../chrome";

// Confirming needs a click, so mail scanners that open the link don't confirm on their own.
export function ConfirmButton({ token }: { token: string }) {
  const [done, action, pending] = useActionState(confirm, null);

  if (done !== null) {
    return (
      <div className="mt-6">
        <p>
          {done ? "Danke, du stehst auf der Warteliste. Wir melden uns, sobald Bautackt startet." : "Dieser Link ist ungültig oder wurde schon benutzt."}
        </p>
        <Link href="/" className="mt-8 inline-block font-semibold text-ink underline decoration-signal decoration-2 underline-offset-4">← Zur Startseite</Link>
      </div>
    );
  }
  return (
    <form action={action} className="mt-6">
      <input type="hidden" name="token" value={token} />
      <button disabled={pending} className={`${buttonClass} px-7 py-4 text-lg`}>
        Anmeldung bestätigen
      </button>
    </form>
  );
}
