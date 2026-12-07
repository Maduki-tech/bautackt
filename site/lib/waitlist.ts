import postgres, { type Sql } from "postgres";
import { MAIL_FROM, SITE_URL } from "./config";

let cachedUrl: string | undefined;
let cachedSql: Sql | null = null;

function getSql(): Sql | null {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (cachedSql && cachedUrl === url) return cachedSql;
  cachedUrl = url;
  cachedSql = postgres(url, { max: 5, idle_timeout: 20 });
  return cachedSql;
}

/** Closes the cached Postgres pool. Intended for clean test teardown. */
export async function closeWaitlistDb() {
  if (!cachedSql) return;
  const sql = cachedSql;
  cachedSql = null;
  cachedUrl = undefined;
  await sql.end();
}

export function validEmail(email: string) {
  return email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Only values from the dropdowns are stored; anything else becomes null.
export const pick = (value: string, allowed: string[]) => (allowed.includes(value) ? value : null);

export type AddSignupOptions = {
  sendMail?: (to: string, link: string) => Promise<void>;
};

export const UNCONFIRMED_RETENTION_DAYS = 14;

/** Deletes unconfirmed signups older than UNCONFIRMED_RETENTION_DAYS. */
export async function purgeExpiredUnconfirmed(sql: Sql) {
  await sql`
    delete from waitlist
    where confirmed_at is null
      and created_at < now() - make_interval(days => ${UNCONFIRMED_RETENTION_DAYS})`;
}

/** Stores an unconfirmed signup and mails the double opt-in link. Already confirmed addresses are left alone. */
export async function addSignup(
  email: string,
  trade: string | null,
  size: string | null,
  opts?: AddSignupOptions,
) {
  const token = crypto.randomUUID();
  const sql = getSql();
  if (!sql) {
    console.log("[waitlist] no DATABASE_URL, signup not stored:", { email, trade, size });
  } else {
    await purgeExpiredUnconfirmed(sql);
    const rows = await sql`
      insert into waitlist (email, trade, size, token) values (${email}, ${trade}, ${size}, ${token})
      on conflict (email) do update set
        trade = excluded.trade,
        size = excluded.size,
        token = excluded.token,
        created_at = now()
        where waitlist.confirmed_at is null
      returning id`;
    if (rows.length === 0) return; // already confirmed, don't mail again
  }
  const send = opts?.sendMail ?? sendConfirmation;
  await send(email, `${SITE_URL}/bestaetigen/?token=${token}`);
}

/** Returns true if the token belonged to an unconfirmed signup within the retention window. */
export async function confirmSignup(token: string) {
  const sql = getSql();
  if (!sql) {
    console.log("[waitlist] no DATABASE_URL, confirmation not stored:", token);
    return true;
  }
  await purgeExpiredUnconfirmed(sql);
  const rows = await sql`
    update waitlist
    set confirmed_at = now()
    where token = ${token}
      and confirmed_at is null
      and created_at >= now() - make_interval(days => ${UNCONFIRMED_RETENTION_DAYS})
    returning id`;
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
