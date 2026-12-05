// Placeholders until the domain is bought. Set the real values in Vercel env vars.
export const SITE_URL = (process.env.SITE_URL ?? "http://localhost:3000").replace(/\/+$/, "");
export const CONTACT_EMAIL = process.env.NEXT_PUBLIC_CONTACT_EMAIL ?? "hallo@example.com";
export const MAIL_FROM = process.env.MAIL_FROM ?? `Bautackt <${CONTACT_EMAIL}>`;

// Waitlist dropdown options, shared by the form and the server-side check.
export const TRADES = ["SHK", "Elektro", "Maler", "Tischler", "Sonstiges"];
export const SIZES = ["1", "2 bis 5", "6 bis 10", "mehr als 10"];
