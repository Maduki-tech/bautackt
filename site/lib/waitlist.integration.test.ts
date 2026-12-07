import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";
import { after, before, beforeEach, describe, test } from "node:test";
import postgres, { type Sql } from "postgres";
import { confirm, signup } from "../app/actions";
import { addSignup, closeWaitlistDb, confirmSignup } from "./waitlist";

const LOCAL_DEFAULT_URL = "postgres://bautackt:bautackt@127.0.0.1:5433/bautackt";
const dbUrl = process.env.TEST_DATABASE_URL || process.env.DATABASE_URL || LOCAL_DEFAULT_URL;

function assertLocalDatabase(urlString: string) {
  const host = new URL(urlString).hostname;
  if (host !== "127.0.0.1" && host !== "localhost") {
    throw new Error(`Refusing to run integration tests against non-local host: ${host}`);
  }
}

assertLocalDatabase(dbUrl);
process.env.DATABASE_URL = dbUrl;

const EMAIL_DOMAIN = "test.bautackt.local";
const testEmail = (name: string) => `${name}@${EMAIL_DOMAIN}`;

let adminSql: Sql;

before(async () => {
  adminSql = postgres(dbUrl, { max: 2 });
  const schema = fs.readFileSync(path.resolve(import.meta.dirname, "../db/schema.sql"), "utf8");
  await adminSql.unsafe(schema);
});

beforeEach(async () => {
  await adminSql`delete from waitlist where email like ${`%@${EMAIL_DOMAIN}`}`;
});

after(async () => {
  await adminSql`delete from waitlist where email like ${`%@${EMAIL_DOMAIN}`}`;
  await closeWaitlistDb();
  await adminSql.end();
});

describe("waitlist Postgres integration", () => {
  test("stores unconfirmed signup and sends double opt-in link", async () => {
    const sent: Array<{ to: string; link: string }> = [];
    const email = testEmail("new-user");

    await addSignup(email, "SHK", "2 bis 5", {
      sendMail: async (to, link) => {
        sent.push({ to, link });
      },
    });

    const rows = await adminSql`select email, trade, size, token, confirmed_at from waitlist where email = ${email}`;
    assert.equal(rows.length, 1);
    assert.equal(rows[0].email, email);
    assert.equal(rows[0].trade, "SHK");
    assert.equal(rows[0].size, "2 bis 5");
    assert.equal(rows[0].confirmed_at, null);
    assert.equal(sent.length, 1);
    assert.equal(sent[0].to, email);
    assert.ok(sent[0].link.endsWith(`/bestaetigen/?token=${rows[0].token}`));
  });

  test("re-submitting an unconfirmed email updates metadata and rotates token", async () => {
    const sent: Array<{ to: string; link: string }> = [];
    const email = testEmail("unconfirmed-retry");

    await addSignup(email, "SHK", "1", { sendMail: async (to, link) => { sent.push({ to, link }); } });
    const [first] = await adminSql`select id, token from waitlist where email = ${email}`;

    await addSignup(email, "Elektro", "6 bis 10", { sendMail: async (to, link) => { sent.push({ to, link }); } });
    const rows = await adminSql`select id, trade, size, token, confirmed_at from waitlist where email = ${email}`;

    assert.equal(rows.length, 1);
    assert.equal(rows[0].id, first.id);
    assert.equal(rows[0].trade, "Elektro");
    assert.equal(rows[0].size, "6 bis 10");
    assert.notEqual(rows[0].token, first.token);
    assert.equal(rows[0].confirmed_at, null);
    assert.equal(sent.length, 2);
  });

  test("confirmSignup marks confirmed once and rejects reused or invalid tokens", async () => {
    const email = testEmail("confirm-once");
    await addSignup(email, "Maler", "1", { sendMail: async () => {} });
    const [row] = await adminSql`select token from waitlist where email = ${email}`;

    assert.equal(await confirmSignup("does-not-exist"), false);
    assert.equal(await confirmSignup(row.token), true);
    assert.equal(await confirmSignup(row.token), false);

    const [afterRow] = await adminSql`select confirmed_at from waitlist where email = ${email}`;
    assert.notEqual(afterRow.confirmed_at, null);
  });

  test("re-submitting an already confirmed email leaves row untouched and sends no mail", async () => {
    const sent: string[] = [];
    const email = testEmail("already-confirmed");

    await addSignup(email, "SHK", "2 bis 5", { sendMail: async (to) => { sent.push(to); } });
    const [initial] = await adminSql`select token from waitlist where email = ${email}`;
    assert.equal(await confirmSignup(initial.token), true);
    const [confirmed] = await adminSql`select trade, size, token, confirmed_at from waitlist where email = ${email}`;

    await addSignup(email, "Tischler", "mehr als 10", { sendMail: async (to) => { sent.push(to); } });
    const [afterRetry] = await adminSql`select trade, size, token, confirmed_at from waitlist where email = ${email}`;

    assert.equal(sent.length, 1);
    assert.equal(afterRetry.trade, confirmed.trade);
    assert.equal(afterRetry.size, confirmed.size);
    assert.equal(afterRetry.token, confirmed.token);
    assert.deepEqual(afterRetry.confirmed_at, confirmed.confirmed_at);
  });

  test("signup and confirm server actions persist and filter invalid options", async () => {
    const email = testEmail("action-flow");

    // Honeypot must not insert a row
    const botForm = new FormData();
    botForm.set("email", testEmail("bot"));
    botForm.set("website", "spam");
    assert.deepEqual(await signup({ status: "idle" }, botForm), { status: "ok" });
    const botRows = await adminSql`select id from waitlist where email = ${testEmail("bot")}`;
    assert.equal(botRows.length, 0);

    // Valid signup normalizes email and drops non-whitelisted size
    const form = new FormData();
    form.set("email", `  ${email.toUpperCase()}  `);
    form.set("trade", "SHK");
    form.set("size", "999");
    form.set("consent", "on");
    assert.deepEqual(await signup({ status: "idle" }, form), { status: "ok" });

    const [stored] = await adminSql`select email, trade, size, token, confirmed_at from waitlist where email = ${email}`;
    assert.equal(stored.email, email);
    assert.equal(stored.trade, "SHK");
    assert.equal(stored.size, null);
    assert.equal(stored.confirmed_at, null);

    // Confirm action flips confirmed_at
    const confirmForm = new FormData();
    confirmForm.set("token", stored.token);
    assert.equal(await confirm(null, confirmForm), true);
    assert.equal(await confirm(null, confirmForm), false);
  });

  test("rejects expired unconfirmed tokens and lazily deletes expired unconfirmed rows", async () => {
    const expiredEmail = testEmail("expired-unconfirmed");
    const confirmedOldEmail = testEmail("old-confirmed");

    await addSignup(expiredEmail, "SHK", "1", { sendMail: async () => {} });
    await addSignup(confirmedOldEmail, "SHK", "1", { sendMail: async () => {} });
    const [confirmedRow] = await adminSql`select token from waitlist where email = ${confirmedOldEmail}`;
    assert.equal(await confirmSignup(confirmedRow.token), true);

    const [expiredRow] = await adminSql`select token from waitlist where email = ${expiredEmail}`;
    await adminSql`
      update waitlist
      set created_at = now() - interval '15 days'
      where email in (${expiredEmail}, ${confirmedOldEmail})`;

    assert.equal(await confirmSignup(expiredRow.token), false);

    const expiredAfter = await adminSql`select id from waitlist where email = ${expiredEmail}`;
    assert.equal(expiredAfter.length, 0);

    const confirmedAfter = await adminSql`select id from waitlist where email = ${confirmedOldEmail}`;
    assert.equal(confirmedAfter.length, 1);
  });
});
