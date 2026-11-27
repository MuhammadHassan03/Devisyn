import { describe, it } from "node:test";
import assert from "node:assert/strict";
import sitemap from "@/app/sitemap";
import robots from "@/app/robots";
import { GET as llms } from "@/app/llms.txt/route";
import { SITE_URL } from "@/content/site";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { breadcrumbJsonLd, faqJsonLd, industryJsonLd, organizationJsonLd, solutionsJsonLd } from "@/lib/jsonld";

describe("sitemap", () => {
  it("lists every page exactly once", () => {
    const urls = sitemap().map((e) => e.url.replace(SITE_URL, "") || "/");
    const expected = ["/", "/solutions", "/industries", ...industries.map((i) => `/industries/${i.slug}`), "/how-we-work", "/about", "/contact", "/privacy", "/terms"];
    assert.deepEqual([...urls].sort(), [...expected].sort());
  });
});

describe("robots", () => {
  it("allows crawling, blocks the API and points to the sitemap", () => {
    const r = robots();
    const rules = Array.isArray(r.rules) ? r.rules : [r.rules];
    assert.ok(rules.every((rule) => rule.disallow === "/api/" && rule.allow === "/"));
    assert.equal(r.sitemap, `${SITE_URL}/sitemap.xml`);
  });
});

describe("llms.txt", () => {
  it("summarises every solution and industry", async () => {
    const text = await llms().text();
    for (const s of solutions) assert.ok(text.includes(s.name), s.name);
    for (const i of industries) assert.ok(text.includes(`${SITE_URL}/industries/${i.slug}`), i.slug);
    assert.match(text, /simulated/);
  });
});

describe("structured data", () => {
  it("describes the organisation and the UK service area", () => {
    const graph = organizationJsonLd()["@graph"];
    const types = graph.map((n) => n["@type"]);
    assert.deepEqual(types, ["Organization", "WebSite", "ProfessionalService"]);
    assert.match(JSON.stringify(graph[2]), /United Kingdom/);
  });

  it("has one Service per capability with an anchor URL", () => {
    const services = solutionsJsonLd()["@graph"];
    assert.equal(services.length, solutions.reduce((n, s) => n + s.capabilities.length, 0));
    for (const s of services) assert.match(s.url, /\/solutions#/);
  });

  it("builds FAQ, breadcrumb and industry schemas", () => {
    assert.equal(faqJsonLd([{ q: "Q?", a: "A." }]).mainEntity[0].acceptedAnswer.text, "A.");
    const crumbs = breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: "Industries", path: "/industries" },
    ]);
    assert.deepEqual(crumbs.itemListElement.map((c) => c.position), [1, 2]);
    assert.equal(industryJsonLd(industries[0]).url, `${SITE_URL}/industries/${industries[0].slug}`);
  });
});
