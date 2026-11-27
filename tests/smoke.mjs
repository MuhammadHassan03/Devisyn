// Section-by-section smoke test against a running server.
// Usage: npm run dev (or build + start), then `npm run test:smoke` (BASE_URL defaults to http://localhost:3000).
const BASE = (process.env.BASE_URL || "http://localhost:3000").replace(/\/$/, "");

/** Every page and the sections that must be rendered on it (matched in the server HTML). */
const PAGES = {
  "/": {
    "header + nav": ['aria-label="Main"', 'href="/solutions"', "Book a Workflow Assessment"],
    hero: ['id="hero-title"', "Less manual work.", "More business moving forward.", 'href="/solutions"'],
    "workflow diagram": ["Workflow", "Illustrative example", "Devisyn agent", "Activity log"],
    problems: ['id="problems-title"', "Calls go unanswered"],
    "core systems": ['id="systems-title"', "Customer Operations", "Internal Operations", "Sales &amp; Business Growth"],
    "product demos": ['id="demos-title"', 'role="tablist"', 'role="tabpanel"', "Simulated demonstration", "Replay"],
    industries: ['id="industries-title"', 'href="/industries/home-services"', 'href="/industries/local-services"'],
    process: ['id="process-title"', "Workflow Assessment", "Run and improve"],
    "closing CTA": ['id="cta-title"'],
    footer: ["<footer", 'href="/privacy"', 'href="/terms"'],
  },
  "/solutions": {
    intro: ["<h1", "Three systems"],
    categories: ['id="customer-operations"', 'id="internal-operations"', 'id="sales-growth"'],
    capabilities: ['id="voice-receptionist"', 'id="document-processing"', 'id="quote-follow-up"', "What it replaces"],
    demos: ['role="tablist"'],
    integrations: ['id="connect-title"'],
  },
  "/industries": { intro: ["<h1"], list: ['href="/industries/property"', 'href="/industries/professional-services"'] },
  "/how-we-work": { phases: ["Phase 01", "Phase 04", "You get"], assessment: ['id="assess-title"'], principles: ['id="principles-title"'], faq: ["<details"] },
  "/about": { intro: ["<h1"], story: ["Why we exist"], founder: ['id="founder-title"', "Muhammad Hassan"], principles: ['id="values-title"'] },
  "/contact": {
    form: ['name="name"', 'name="business"', 'name="email"', 'name="phone"', 'name="type"', 'name="message"', 'name="website"', "Request my assessment"],
    "next steps": ["What happens next"],
  },
  "/privacy": { content: ["<h1", "Your rights"] },
  "/terms": { content: ["<h1", "Demonstrations are simulated"] },
};
for (const slug of ["home-services", "property", "professional-services", "local-services"]) {
  PAGES[`/industries/${slug}`] = {
    breadcrumb: ['aria-label="Breadcrumb"'],
    pains: ['id="pains-title"'],
    automations: ['id="auto-title"'],
    workflow: ['id="flow-title"', "· System"],
    faq: ['id="ind-faq-title"', "<details"],
    "other industries": ['aria-label="Other industries"'],
  };
}

/** Content that must NOT appear. */
const ABSENT = {
  "/": ['id="founder-title"', "monogram"],
  "/about": ["monogram", "founder.jpg"],
};

let failures = 0;
const fail = (msg) => {
  failures++;
  console.log(`  ✖ ${msg}`);
};

const links = new Set();
for (const [path, sections] of Object.entries(PAGES)) {
  const res = await fetch(BASE + path);
  // React separates adjacent text nodes with <!-- --> in server HTML
  const html = (await res.text()).replaceAll("<!-- -->", "");
  console.log(`${res.status === 200 ? "✔" : "✖"} ${path} (${res.status})`);
  if (res.status !== 200) fail(`${path} returned ${res.status}`);
  for (const [section, needles] of Object.entries(sections)) {
    const missing = needles.filter((n) => !html.includes(n));
    if (missing.length) fail(`${path} › ${section}: missing ${missing.join(", ")}`);
    else console.log(`  ✔ ${section}`);
  }
  for (const n of ABSENT[path] ?? []) if (html.includes(n)) fail(`${path}: should not contain ${n}`);
  if ((html.match(/<h1[\s>]/g) || []).length !== 1) fail(`${path}: expected exactly one <h1>`);
  for (const m of html.matchAll(/href="(\/[^"#]*)(#[^"]*)?"/g)) if (!m[1].startsWith("/_next")) links.add(m[1]);
}

for (const href of links) {
  const res = await fetch(BASE + href);
  if (res.status !== 200) fail(`link ${href} returned ${res.status}`);
}
console.log(`✔ ${links.size} internal links checked`);

const api = await fetch(`${BASE}/api/lead`, { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
if (api.status !== 422) fail(`/api/lead with empty body should be 422, got ${api.status}`);
else console.log("✔ /api/lead rejects an empty submission");

const missing = await fetch(`${BASE}/industries/not-a-real-industry`);
if (missing.status !== 404) fail(`unknown industry should be 404, got ${missing.status}`);
else console.log("✔ unknown pages return 404");

console.log(failures ? `\n${failures} problem(s)` : "\nAll sections present.");
process.exit(failures ? 1 : 0);
