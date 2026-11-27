import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { cleanContext, validateLead } from "@/lib/leadSchema";
import { site } from "@/content/site";

const TYPES = site.contact.form.businessTypes;
const valid = { name: "Ada Lovelace", business: "Example Plumbing Ltd", type: TYPES[0], email: "ada@example.com", phone: "", message: "" };

describe("validateLead", () => {
  it("accepts a complete submission with optional fields empty", () => {
    const r = validateLead(valid, TYPES);
    assert.equal(r.ok, true);
    assert.deepEqual(r.errors, {});
  });

  it("requires name, business, type and email", () => {
    const r = validateLead({}, TYPES);
    assert.equal(r.ok, false);
    assert.deepEqual(r.errors, { name: "required", business: "required", type: "required", email: "required" });
  });

  it("treats phone and message as optional", () => {
    const r = validateLead({ ...valid, phone: undefined, message: undefined }, TYPES);
    assert.equal(r.ok, true);
  });

  it("rejects malformed email and phone", () => {
    const r = validateLead({ ...valid, email: "not-an-email", phone: "call me" }, TYPES);
    assert.equal(r.errors.email, "invalid");
    assert.equal(r.errors.phone, "invalid");
  });

  it("accepts UK phone formats", () => {
    for (const phone of ["07700 900123", "+44 7700 900123", "(020) 7946 0958"]) {
      assert.equal(validateLead({ ...valid, phone }, TYPES).ok, true, phone);
    }
  });

  it("only accepts industries from the form list", () => {
    assert.equal(validateLead({ ...valid, type: "Spaceships" }, TYPES).errors.type, "invalid");
  });

  it("flags values that are too long", () => {
    assert.equal(validateLead({ ...valid, name: "x".repeat(121) }, TYPES).errors.name, "tooLong");
    assert.equal(validateLead({ ...valid, message: "x".repeat(2001) }, TYPES).errors.message, "tooLong");
    assert.equal(validateLead({ ...valid, message: "x".repeat(2000) }, TYPES).ok, true);
  });

  it("collapses whitespace and strips control characters in single-line fields", () => {
    const r = validateLead({ ...valid, name: "  Ada \n\t Lovelace\u0000 " }, TYPES);
    assert.equal(r.values.name, "Ada Lovelace");
  });

  it("keeps line breaks in the message but limits blank lines", () => {
    const r = validateLead({ ...valid, message: "Line one\r\n\r\n\r\n\r\nLine   two\u0007" }, TYPES);
    assert.equal(r.values.message, "Line one\n\nLine two");
  });

  it("ignores non-string input", () => {
    const r = validateLead({ ...valid, name: 42, email: { a: 1 } } as Record<string, unknown>, TYPES);
    assert.equal(r.errors.name, "required");
    assert.equal(r.errors.email, "required");
  });
});

describe("cleanContext", () => {
  it("trims and caps tracking fields", () => {
    const c = cleanContext({ page: " https://x.test/ ", utmSource: "a".repeat(600), referrer: 5 });
    assert.equal(c.page, "https://x.test/");
    assert.equal(c.utmSource.length, 500);
    assert.equal(c.referrer, "");
  });
});
