import { CONTACT_EMAIL } from "./config";

export type LegalInfo = {
  name: string;
  street: string;
  city: string;
  country: string;
  email: string;
  phone?: string;
  vatId?: string;
  widId?: string;
};

const PLACEHOLDER = "[Nicht konfiguriert]";

function readOptional(value: string | undefined): string | undefined {
  const trimmed = value?.trim();
  return trimmed ? trimmed : undefined;
}

/**
 * Loads operator details for Impressum and Datenschutzerklärung from env vars
 * so personal address data never enters the public git repository.
 * Fails hard on Vercel production deploys if required fields are missing.
 */
export function getLegalInfo(env: Record<string, string | undefined> = process.env): LegalInfo {
  const name = readOptional(env.LEGAL_NAME);
  const street = readOptional(env.LEGAL_STREET);
  const city = readOptional(env.LEGAL_CITY);

  const missing: string[] = [];
  if (!name) missing.push("LEGAL_NAME");
  if (!street) missing.push("LEGAL_STREET");
  if (!city) missing.push("LEGAL_CITY");

  if (env.VERCEL_ENV === "production" && missing.length > 0) {
    throw new Error(`Missing required legal environment variables in production: ${missing.join(", ")}`);
  }

  return {
    name: name ?? PLACEHOLDER,
    street: street ?? PLACEHOLDER,
    city: city ?? PLACEHOLDER,
    country: readOptional(env.LEGAL_COUNTRY) ?? "Deutschland",
    email: readOptional(env.NEXT_PUBLIC_CONTACT_EMAIL) ?? CONTACT_EMAIL,
    phone: readOptional(env.LEGAL_PHONE),
    vatId: readOptional(env.LEGAL_VAT_ID),
    widId: readOptional(env.LEGAL_WID_ID),
  };
}
