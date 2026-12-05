import postgres from "postgres";
import { MAIL_FROM, SITE_URL } from "./config";

const sql = process.env.DATABASE_URL
  ? postgres(process.env.DATABASE_URL, { max: 5, idle_timeout: 20 })
  : null;

export function validEmail(email: string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Only values from the dropdowns are stored; anything else becomes null.
export const pick = (value: string, allowed: string[]) => (allowed.includes(value) ? value : null);

/** Stores an unconfirmed signup and mails the double opt-in link. Already confirmed addresses are left alone. */
export async function addSignup(email: string, trade: string | null, size: string | null) {
  const token = crypto.randomUUID();
  if (!sql) {
    console.log("[waitlist] no DATABASE_URL, signup not stored:", { email, trade, size });
  } else {
    const rows = await sql`
      insert into waitlist (email, trade, size, token) values (${email}, ${trade}, ${size}, ${token})
      on conflict (email) do update set trade = excluded.trade, size = excluded.size, token = excluded.token
        where waitlist.confirmed_at is null
      returning id`;
    if (rows.length === 0) return; // already confirmed, don't mail again
  }
  await sendConfirmation(email, `${SITE_URL}/bestaetigen/?token=${token}`);
}

/** Returns true if the token belonged to an unconfirmed signup. */
export async function confirmSignup(token: string) {
  if (!sql) {
    console.log("[waitlist] no DATABASE_URL, confirmation not stored:", token);
    return true;
  }
  // shortcut: tokens never expire, add an expiry if old links become a problem.
  const rows = await sql`update waitlist set confirmed_at = now() where token = ${token} and confirmed_at is null returning id`;
  return rows.length > 0;
}

async function sendConfirmation(to: string, link: string) {
  const text = `Hallo,

danke für dein Interesse an Bautackt. Bitte bestätige deine Anmeldung zur Warteliste:

${link}

Wenn du dich nicht angemeldet hast, ignoriere diese E-Mail einfach. Ohne Bestätigung schreiben wir dir nicht.

Bautackt`;
  if (!process.env.RESEND_API_KEY) {
    console.log(`[waitlist] no RESEND_API_KEY, confirmation mail to ${to}:\n${text}`);
    return;
  }
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: MAIL_FROM, to, subject: "Bitte bestätige deine Anmeldung bei Bautackt", text }),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
}
