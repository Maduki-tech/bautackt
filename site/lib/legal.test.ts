import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { getLegalInfo } from "./legal";

describe("getLegalInfo", () => {
  test("returns placeholders locally when required env vars are unset", () => {
    const info = getLegalInfo({});
    assert.equal(info.name, "[Nicht konfiguriert]");
    assert.equal(info.street, "[Nicht konfiguriert]");
    assert.equal(info.city, "[Nicht konfiguriert]");
    assert.equal(info.country, "Deutschland");
    assert.equal(info.email, "info@bautackt.de");
    assert.equal(info.phone, undefined);
    assert.equal(info.vatId, undefined);
    assert.equal(info.widId, undefined);
  });

  test("reads configured required and optional env vars and trims whitespace", () => {
    const info = getLegalInfo({
      LEGAL_NAME: "  Max Mustermann  ",
      LEGAL_STREET: " Musterstraße 12 ",
      LEGAL_CITY: " 12345 Musterstadt ",
      LEGAL_COUNTRY: " Österreich ",
      NEXT_PUBLIC_CONTACT_EMAIL: " kontakt@bautackt.de ",
      LEGAL_PHONE: " +49 30 123456 ",
      LEGAL_VAT_ID: " DE123456789 ",
      LEGAL_WID_ID: "   ",
    });
    assert.equal(info.name, "Max Mustermann");
    assert.equal(info.street, "Musterstraße 12");
    assert.equal(info.city, "12345 Musterstadt");
    assert.equal(info.country, "Österreich");
    assert.equal(info.email, "kontakt@bautackt.de");
    assert.equal(info.phone, "+49 30 123456");
    assert.equal(info.vatId, "DE123456789");
    assert.equal(info.widId, undefined);
  });

  test("throws on Vercel production deploys when required legal env vars are missing", () => {
    assert.throws(
      () => getLegalInfo({ VERCEL_ENV: "production", LEGAL_NAME: "Max Mustermann" }),
      /LEGAL_STREET, LEGAL_CITY/,
    );
  });

  test("succeeds on Vercel production deploys when required legal env vars are set", () => {
    const info = getLegalInfo({
      VERCEL_ENV: "production",
      LEGAL_NAME: "Max Mustermann",
      LEGAL_STREET: "Musterstraße 12",
      LEGAL_CITY: "12345 Musterstadt",
    });
    assert.equal(info.name, "Max Mustermann");
    assert.equal(info.street, "Musterstraße 12");
    assert.equal(info.city, "12345 Musterstadt");
  });
});
