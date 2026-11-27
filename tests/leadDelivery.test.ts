import { afterEach, beforeEach, describe, it } from "node:test";
import assert from "node:assert/strict";
import { configured, deliverLead, londonTimestamp, sourceLabel, type Lead } from "@/lib/leadDelivery";
import { rateLimited } from "@/lib/rateLimit";

const KEYS = ["SHEET_WEBHOOK_URL", "SHEET_WEBHOOK_SECRET", "RESEND_API_KEY", "LEAD_TO_EMAIL"];
const saved: Record<string, string | undefined> = {};

const lead: Lead = {
  name: "Ada",
  business: "Example Ltd",
  type: "Other",
  email: "ada@example.com",
  phone: "",
  message: "Hello",
  page: "",
  referrer: "",
  utmSource: "",
  utmMedium: "",
  utmCampaign: "",
  userAgent: "",
  ip: "127.0.0.1",
  receivedAt: "",
};

describe("lead delivery helpers", () => {
  beforeEach(() => KEYS.forEach((k) => ((saved[k] = process.env[k]), delete process.env[k])));
  afterEach(() => KEYS.forEach((k) => (saved[k] === undefined ? delete process.env[k] : (process.env[k] = saved[k]))));

  it("formats timestamps in UK time", () => {
    assert.match(londonTimestamp(new Date("2026-07-01T12:00:00Z")), /01 Jul 2026, 13:00:00 BST/);
    assert.match(londonTimestamp(new Date("2026-12-01T12:00:00Z")), /01 Dec 2026, 12:00:00 GMT/);
  });

  it("labels the source from UTM tags, then the referrer, then direct", () => {
    assert.equal(sourceLabel({ ...lead, utmSource: "google", utmMedium: "cpc" }), "google / cpc");
    assert.equal(sourceLabel({ ...lead, referrer: "https://ref.test" }), "referrer: https://ref.test");
    assert.equal(sourceLabel(lead), "direct");
  });

  it("only treats a channel as configured when all its variables are set", () => {
    assert.deepEqual(configured(), { sheet: false, email: false });
    process.env.SHEET_WEBHOOK_URL = "https://x.test";
    assert.equal(configured().sheet, false);
    process.env.SHEET_WEBHOOK_SECRET = "s";
    assert.equal(configured().sheet, true);
  });

  it("logs instead of failing when nothing is configured", async (t) => {
    const log = t.mock.method(console, "log", () => {});
    assert.deepEqual(await deliverLead(lead), []);
    assert.equal(log.mock.callCount(), 1);
  });

  it("throws only when every configured channel fails", async (t) => {
    t.mock.method(console, "error", () => {});
    process.env.SHEET_WEBHOOK_URL = "https://sheet.test/exec";
    process.env.SHEET_WEBHOOK_SECRET = "s";
    t.mock.method(globalThis, "fetch", async () => new Response("<html>", { status: 500 }));
    await assert.rejects(deliverLead(lead), /all deliveries failed/);
  });

  it("succeeds when the sheet accepts the lead and sends the message as notes", async (t) => {
    process.env.SHEET_WEBHOOK_URL = "https://sheet.test/exec";
    process.env.SHEET_WEBHOOK_SECRET = "s";
    const fetchMock = t.mock.method(globalThis, "fetch", async () => Response.json({ ok: true }));
    assert.deepEqual(await deliverLead(lead), ["sheet"]);
    const body = JSON.parse(String(fetchMock.mock.calls[0].arguments[1]?.body));
    assert.equal(body.notes, "Hello");
    assert.equal(body.secret, "s");
  });
});

describe("rateLimited", () => {
  it("allows five requests per IP in ten minutes, then blocks", () => {
    const now = Date.now();
    for (let i = 0; i < 5; i++) assert.equal(rateLimited("ip-a", now + i), false);
    assert.equal(rateLimited("ip-a", now + 6), true);
    assert.equal(rateLimited("ip-b", now + 6), false, "other IPs are unaffected");
    assert.equal(rateLimited("ip-a", now + 10 * 60 * 1000 + 10), false, "window expires");
  });
});
