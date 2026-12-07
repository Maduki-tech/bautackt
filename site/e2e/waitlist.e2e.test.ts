import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { after, before, beforeEach, describe, test } from "node:test";
import { chromium, type Browser } from "playwright-core";
import postgres, { type Sql } from "postgres";

const PORT = 3105;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const DB_URL = process.env.TEST_DATABASE_URL || "postgres://bautackt:bautackt@127.0.0.1:5433/bautackt";
const EMAIL_DOMAIN = "e2e.bautackt.local";
const testEmail = (name: string) => `${name}@${EMAIL_DOMAIN}`;

function findChromium(): string {
  const candidates = [
    process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,
    "/usr/sbin/chromium",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
    "/usr/bin/google-chrome",
  ].filter((p): p is string => Boolean(p));

  for (const candidate of candidates) {
    if (fs.existsSync(candidate)) return candidate;
  }
  throw new Error("No Chromium binary found. Set PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH.");
}

async function waitForServer(url: string, timeoutMs = 20_000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(url);
      if (res.ok) return;
    } catch {
      // keep polling until server listens
    }
    await new Promise((r) => setTimeout(r, 250));
  }
  throw new Error(`Server at ${url} did not respond within ${timeoutMs}ms`);
}

let server: ChildProcess;
let browser: Browser;
let sql: Sql;

before(async () => {
  const host = new URL(DB_URL).hostname;
  if (host !== "127.0.0.1" && host !== "localhost") {
    throw new Error(`Refusing to run E2E tests against non-local host: ${host}`);
  }

  sql = postgres(DB_URL, { max: 2 });
  const schema = fs.readFileSync(path.resolve(import.meta.dirname, "../db/schema.sql"), "utf8");
  await sql.unsafe(schema);

  const siteDir = path.resolve(import.meta.dirname, "..");
  server = spawn("bun", ["x", "next", "start", "-H", "127.0.0.1", "-p", String(PORT)], {
    cwd: siteDir,
    env: {
      ...process.env,
      DATABASE_URL: DB_URL,
      SITE_URL: BASE_URL,
      RESEND_API_KEY: "",
    },
    stdio: "pipe",
  });

  await waitForServer(`${BASE_URL}/`);
  browser = await chromium.launch({
    executablePath: findChromium(),
    headless: true,
  });
});

beforeEach(async () => {
  await sql`delete from waitlist where email like ${`%@${EMAIL_DOMAIN}`}`;
});

after(async () => {
  if (sql) {
    await sql`delete from waitlist where email like ${`%@${EMAIL_DOMAIN}`}`;
    await sql.end();
  }
  if (browser) await browser.close();
  if (server) server.kill("SIGTERM");
});

describe("waitlist browser E2E", () => {
  test("landing page inline signup and double opt-in confirmation flow", async () => {
    const email = testEmail("landing");
    const page = await browser.newPage();

    try {
      await page.goto(`${BASE_URL}/`, { waitUntil: "networkidle" });

      const form = page.locator("form").first();
      await form.locator('input[name="email"]').fill(email);
      await form.locator('input[name="consent"]').check();
      await form.getByRole("button", { name: "Auf die Warteliste" }).click();

      await page.getByText("Fast geschafft.").first().waitFor({ timeout: 10_000 });

      const rows = await sql`select email, token, confirmed_at from waitlist where email = ${email}`;
      assert.equal(rows.length, 1);
      assert.equal(rows[0].confirmed_at, null);
      const token: string = rows[0].token;

      // Visiting the confirmation link alone must NOT confirm (mail-scanner protection)
      await page.goto(`${BASE_URL}/bestaetigen/?token=${encodeURIComponent(token)}`, { waitUntil: "networkidle" });
      await page.getByRole("button", { name: "Anmeldung bestätigen" }).waitFor();
      const [beforeClick] = await sql`select confirmed_at from waitlist where email = ${email}`;
      assert.equal(beforeClick.confirmed_at, null);

      // Clicking the button confirms the signup
      await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
      await page.getByText("Danke, du stehst auf der Warteliste.").waitFor({ timeout: 10_000 });
      const [afterClick] = await sql`select confirmed_at from waitlist where email = ${email}`;
      assert.notEqual(afterClick.confirmed_at, null);

      // Reusing the same link reports it as already used
      await page.goto(`${BASE_URL}/bestaetigen/?token=${encodeURIComponent(token)}`, { waitUntil: "networkidle" });
      await page.getByRole("button", { name: "Anmeldung bestätigen" }).click();
      await page.getByText("Dieser Link ist ungültig oder wurde schon benutzt.").waitFor({ timeout: 10_000 });
    } finally {
      await page.close();
    }
  });

  test("confirmation page without token shows incomplete link message", async () => {
    const page = await browser.newPage();
    try {
      await page.goto(`${BASE_URL}/bestaetigen/`, { waitUntil: "networkidle" });
      await page.getByText("Der Link ist unvollständig.").waitFor({ timeout: 10_000 });
    } finally {
      await page.close();
    }
  });

  test("demo flow ends in full waitlist form with trade and size stored in Postgres", async () => {
    const email = testEmail("demo-shk");
    const page = await browser.newPage();

    try {
      await page.goto(`${BASE_URL}/demo/`, { waitUntil: "networkidle" });

      // Step 1: open job
      await page.getByRole("button", { name: /Wartung Gasbrennwertkessel/ }).click();

      // Step 2: clock in, wait for 1 simulated minute (1s), then clock out
      await page.getByRole("button", { name: "Einstempeln" }).click();
      const finishTimer = page.getByRole("button", { name: "Ausstempeln & Bericht" });
      await page.waitForFunction(
        () => {
          const btn = Array.from(document.querySelectorAll("button")).find((b) =>
            b.textContent?.includes("Ausstempeln & Bericht"),
          );
          return Boolean(btn && !btn.hasAttribute("disabled"));
        },
        undefined,
        { timeout: 5_000 },
      );
      await finishTimer.click();

      // Step 3: sign on canvas and finish report
      const canvas = page.locator("canvas").first();
      const box = await canvas.boundingBox();
      assert.ok(box, "signature canvas should be visible");
      await page.mouse.move(box.x + 20, box.y + 20);
      await page.mouse.down();
      await page.mouse.move(box.x + 120, box.y + 40);
      await page.mouse.up();
      await page.getByRole("button", { name: "Bericht abschließen" }).click();

      // Step 4: send invoice
      await page.getByRole("button", { name: "Per E-Mail senden" }).click();

      // Step 5: fill full waitlist form with trade and size
      await page.locator('input[name="email"]').fill(email);
      await page.locator('select[name="trade"]').selectOption("SHK");
      await page.locator('select[name="size"]').selectOption("2 bis 5");
      await page.locator('input[name="consent"]').check();
      await page.getByRole("button", { name: "Auf die Warteliste" }).click();

      await page.getByText("Fast geschafft.").waitFor({ timeout: 10_000 });

      const rows = await sql`select email, trade, size, confirmed_at from waitlist where email = ${email}`;
      assert.equal(rows.length, 1);
      assert.equal(rows[0].trade, "SHK");
      assert.equal(rows[0].size, "2 bis 5");
      assert.equal(rows[0].confirmed_at, null);
    } finally {
      await page.close();
    }
  });

  test("legal pages render real Impressum and Datenschutzerklärung content", async () => {
    const page = await browser.newPage();
    try {
      await page.goto(`${BASE_URL}/impressum/`, { waitUntil: "networkidle" });
      await page.getByRole("heading", { name: "Angaben gemäß § 5 DDG" }).waitFor({ timeout: 10_000 });
      assert.equal(await page.getByText("Folgt in Kürze.").count(), 0);

      await page.goto(`${BASE_URL}/datenschutz/`, { waitUntil: "networkidle" });
      await page.getByRole("heading", { name: "3. Warteliste (Double-Opt-In)" }).waitFor({ timeout: 10_000 });
      assert.equal(await page.getByText("Folgt in Kürze.").count(), 0);
    } finally {
      await page.close();
    }
  });
});
