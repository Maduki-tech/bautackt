import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { signup } from "../app/actions";
import { SIZES, TRADES } from "./config";
import { pick, validEmail } from "./waitlist";

describe("validEmail", () => {
  test("accepts standard addresses", () => {
    assert.equal(validEmail("meister@shk-weber.de"), true);
    assert.equal(validEmail("info+warteliste@heizung.example.co.uk"), true);
  });

  test("rejects empty, malformed, whitespace, and oversized addresses", () => {
    assert.equal(validEmail(""), false);
    assert.equal(validEmail("not-an-email"), false);
    assert.equal(validEmail("missing-domain@"), false);
    assert.equal(validEmail("@missing-local.de"), false);
    assert.equal(validEmail("no-tld@localhost"), false);
    assert.equal(validEmail("has space@example.de"), false);
    assert.equal(validEmail(`${"a".repeat(245)}@example.de`), false);
  });
});

describe("pick", () => {
  test("returns allowed trade and size options and null for unknown values", () => {
    assert.equal(pick("SHK", TRADES), "SHK");
    assert.equal(pick("2 bis 5", SIZES), "2 bis 5");
    assert.equal(pick("", TRADES), null);
    assert.equal(pick("Dachdecker", TRADES), null);
    assert.equal(pick("100", SIZES), null);
  });
});

describe("signup action validation", () => {
  test("silently accepts honeypot submissions without failing", async () => {
    const form = new FormData();
    form.set("email", "not-even-valid");
    form.set("website", "https://spam.example");

    const res = await signup({ status: "idle" }, form);
    assert.deepEqual(res, { status: "ok" });
  });

  test("returns German validation error for invalid emails", async () => {
    const form = new FormData();
    form.set("email", "ungueltig");
    form.set("consent", "on");

    const res = await signup({ status: "idle" }, form);
    assert.equal(res.status, "error");
    assert.match(res.message ?? "", /gültige E-Mail-Adresse/);
  });

  test("returns German validation error when consent checkbox is not checked", async () => {
    const form = new FormData();
    form.set("email", "meister@shk-weber.de");

    const res = await signup({ status: "idle" }, form);
    assert.equal(res.status, "error");
    assert.match(res.message ?? "", /Einwilligung/);
  });
});
