"use server";

import { SIZES, TRADES } from "@/lib/config";
import { addSignup, confirmSignup, pick, validEmail } from "@/lib/waitlist";

export type SignupState = { status: "idle" | "ok" | "error"; message?: string };

export async function signup(_prev: SignupState, form: FormData): Promise<SignupState> {
  if (form.get("website")) return { status: "ok" }; // honeypot: bots fill the hidden field
  const email = String(form.get("email") ?? "").trim().toLowerCase();
  if (!validEmail(email)) return { status: "error", message: "Bitte gib eine gültige E-Mail-Adresse ein." };
  if (form.get("consent") !== "on") {
    return { status: "error", message: "Bitte bestätige deine Einwilligung zur Warteliste." };
  }
  try {
    await addSignup(email, pick(String(form.get("trade")), TRADES), pick(String(form.get("size")), SIZES));
    return { status: "ok" };
  } catch (e) {
    console.error("[waitlist] signup failed", e);
    return { status: "error", message: "Das hat leider nicht geklappt. Bitte versuch es später noch einmal." };
  }
}

export async function confirm(_prev: boolean | null, form: FormData): Promise<boolean> {
  return confirmSignup(String(form.get("token") ?? ""));
}
