/** One describe block per site section: each checks the data that section renders from. */
import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { CTA, site } from "@/content/site";
import { home } from "@/content/home";
import { connections, solutions } from "@/content/solutions";
import { getIndustry, industries } from "@/content/industries";
import { phases, principles, processFaq } from "@/content/process";
import { demos } from "@/content/demos";

const ROOT = process.cwd();
/** true when an internal href maps to a real route in /app (dynamic industry routes resolved from content) */
function routeExists(href: string): boolean {
  const path = href.split("#")[0].replace(/\/$/, "");
  if (path === "") return existsSync(join(ROOT, "app", "page.tsx"));
  const industry = path.match(/^\/industries\/([^/]+)$/);
  if (industry) return Boolean(getIndustry(industry[1]));
  return existsSync(join(ROOT, "app", ...path.slice(1).split("/"), "page.tsx"));
}
const unique = (xs: string[]) => new Set(xs).size === xs.length;

describe("header and navigation", () => {
  it("links every nav item to an existing page", () => {
    assert.ok(site.nav.length >= 4);
    for (const item of site.nav) assert.ok(routeExists(item.href), item.href);
  });

  it("uses the agreed CTAs and destinations", () => {
    assert.equal(CTA.primary.label, "Book a Workflow Assessment");
    assert.equal(CTA.secondary.label, "Explore Our Solutions");
    assert.ok(routeExists(CTA.primary.href) && routeExists(CTA.secondary.href));
  });
});

describe("hero", () => {
  it("carries the core brand message", () => {
    assert.equal(site.tagline, "Less manual work. More business moving forward.");
    assert.match(site.description, /automate customer communication, operations and repetitive workflows/);
  });
});

describe("problems section", () => {
  it("pairs every problem with a fix", () => {
    assert.ok(home.problems.items.length >= 4);
    for (const item of home.problems.items) assert.ok(item.problem && item.fix);
  });
});

describe("solutions (core systems)", () => {
  it("has the three agreed categories", () => {
    assert.deepEqual(
      solutions.map((s) => s.name),
      ["Customer Operations", "Internal Operations", "Sales & Business Growth"],
    );
  });

  it("covers every service from the brief", () => {
    const names = solutions.flatMap((s) => s.capabilities.map((c) => c.name.toLowerCase()));
    for (const expected of ["voice receptionist", "inquiry handling", "lead qualification", "appointment scheduling", "follow-up", "document processing", "email automation", "data extraction", "crm", "administrative", "lead management", "quote follow-up", "reactivation", "reporting", "marketing"]) {
      assert.ok(names.some((n) => n.includes(expected)), expected);
    }
  });

  it("gives every capability unique anchor ids and complete copy", () => {
    const ids = solutions.flatMap((s) => [s.id, ...s.capabilities.map((c) => c.id)]);
    assert.ok(unique(ids));
    for (const c of solutions.flatMap((s) => s.capabilities)) {
      assert.ok(c.summary && c.replaces && c.does.length >= 2, c.id);
    }
    assert.ok(connections.length >= 6);
  });
});

describe("industries", () => {
  it("has the four agreed industries with unique slugs", () => {
    assert.deepEqual(
      industries.map((i) => i.slug),
      ["home-services", "property", "professional-services", "local-services"],
    );
  });

  it("lists the sectors named in the brief", () => {
    const sectors = industries.flatMap((i) => i.sectors).join(" ").toLowerCase();
    for (const s of ["plumbing", "hvac", "roofing", "electrical", "cleaning", "estate", "letting", "property management", "recruitment", "accounting", "consulting", "auto repair", "salons"]) {
      assert.ok(sectors.includes(s), s);
    }
  });

  it("gives every industry page complete sections", () => {
    const categoryIds = solutions.map((s) => s.id);
    for (const i of industries) {
      assert.ok(i.headline && i.intro && i.metaDescription.length <= 170, `${i.slug} copy`);
      assert.ok(i.pains.length >= 3, `${i.slug} pains`);
      assert.ok(i.automations.length >= 3, `${i.slug} automations`);
      for (const a of i.automations) assert.ok(categoryIds.includes(a.category), `${i.slug}: ${a.category}`);
      assert.ok(i.workflow.steps.length >= 3, `${i.slug} workflow`);
      for (const s of i.workflow.steps) assert.ok(["Customer", "System", "Your team"].includes(s.actor));
      assert.ok(i.faq.length >= 1, `${i.slug} faq`);
    }
  });

  it("looks industries up by slug", () => {
    assert.equal(getIndustry("property")?.name, "Property");
    assert.equal(getIndustry("nope"), undefined);
  });
});

describe("product demos", () => {
  it("has one demo per solution category, clearly labelled", () => {
    assert.equal(demos.length, 3);
    assert.ok(unique(demos.map((d) => d.id)));
    assert.deepEqual(demos.map((d) => d.kind), ["voice", "document", "followup"]);
  });

  it("schedules every step in order and within the demo's duration", () => {
    for (const d of demos) {
      const times =
        d.kind === "voice"
          ? [...d.transcript, ...d.fields, ...d.actions].map((x) => x.at)
          : d.kind === "document"
            ? [...d.fields, ...d.actions].map((x) => x.at)
            : d.events.map((e) => e.at);
      for (const t of times) assert.ok(t >= 0 && t < d.duration, `${d.id}: ${t}ms`);
      if (d.kind === "voice") {
        const lines = d.transcript.map((l) => l.at);
        assert.deepEqual(lines, [...lines].sort((a, b) => a - b), "transcript in order");
      }
      if (d.kind === "followup") {
        const stages = d.events.flatMap((e) => (e.stage === undefined ? [] : [e.stage]));
        assert.deepEqual(stages, [...stages].sort((a, b) => a - b), "pipeline only moves forward");
        assert.ok(Math.max(...stages) < d.stages.length);
      }
    }
  });

  it("flags low-confidence extraction for review", () => {
    const doc = demos.find((d) => d.kind === "document");
    assert.ok(doc && doc.kind === "document");
    assert.ok(doc.fields.some((f) => f.confidence < 80));
    assert.ok(doc.actions.some((a) => a.tone === "review"));
  });
});

describe("implementation process", () => {
  it("has four phases, each saying what the client gets and how much time it takes", () => {
    assert.equal(phases.length, 4);
    assert.equal(phases[0].name, "Workflow Assessment");
    for (const p of phases) assert.ok(p.youGet && p.yourTime && p.happens.length >= 2, p.name);
    assert.ok(principles.length >= 3 && processFaq.length >= 3);
  });
});

describe("founder", () => {
  it("is honest and has no photo", () => {
    assert.ok(site.founder.name && site.founder.intro);
    assert.ok(!("photo" in site.founder), "the portrait was removed on request");
    assert.match(site.founder.paragraphs.join(" "), /won't invent any/);
  });
});

describe("contact form", () => {
  it("offers the target industries plus Other", () => {
    const types = site.contact.form.businessTypes;
    assert.ok(unique(types));
    assert.equal(types[types.length - 1], "Other");
    assert.ok(types.length >= 6);
  });

  it("has a message for every validation error", () => {
    const e = site.contact.form.fieldErrors;
    for (const key of ["required", "invalid", "invalidEmail", "invalidPhone", "tooLong"] as const) assert.ok(e[key]);
  });
});

describe("footer and legal", () => {
  it("has both legal pages with content", () => {
    for (const doc of [site.legal.privacy, site.legal.terms]) assert.ok(doc.sections.length >= 3);
    assert.ok(routeExists("/privacy") && routeExists("/terms"));
  });

  it("states that demos are simulated", () => {
    assert.match(JSON.stringify(site.legal.terms), /simulated/i);
  });
});

describe("no fabricated proof", () => {
  it("contains no testimonials, client logos or results claims in the copy", () => {
    const all = JSON.stringify({ site, home, solutions, industries, phases, principles, processFaq }).toLowerCase();
    for (const banned of ["testimonial:", "trusted by", "% increase", "case study:"]) assert.ok(!all.includes(banned), banned);
  });
});
