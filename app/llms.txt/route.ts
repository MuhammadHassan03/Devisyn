import { industries } from "@/content/industries";
import { phases, processFaq } from "@/content/process";
import { SITE_URL, site } from "@/content/site";
import { solutions } from "@/content/solutions";

export const dynamic = "force-static";

function buildLlmsTxt(): string {
  const lines = [
    `# ${site.name}`,
    "",
    `> ${site.description}`,
    "",
    `${site.name} is an AI automation studio. It designs, builds and runs automated systems for customer communication, internal operations and sales follow-up. Its first market is the United Kingdom; it also works with international clients. Demonstrations on the website are simulated with example data.`,
    "",
    "## Solutions",
    "",
    ...solutions.flatMap((cat) => [
      `### ${cat.name}`,
      cat.intro,
      ...cat.capabilities.map((c) => `- **${c.name}**: ${c.summary} Replaces: ${c.replaces}`),
      "",
    ]),
    "## Industries",
    "",
    ...industries.map((i) => `- [${i.name}](${SITE_URL}/industries/${i.slug}) (${i.sectors.join(", ")}): ${i.intro}`),
    "",
    "## How engagements work",
    "",
    ...phases.map((p) => `${p.n}. **${p.name}**: ${p.summary} You get: ${p.youGet}`),
    "",
    "## Frequently asked questions",
    "",
    ...processFaq.flatMap((f) => [`**${f.q}**`, f.a, ""]),
    "## Links",
    "",
    `- [Home](${SITE_URL}/)`,
    `- [Solutions](${SITE_URL}/solutions)`,
    `- [Industries](${SITE_URL}/industries)`,
    `- [How We Work](${SITE_URL}/how-we-work)`,
    `- [About](${SITE_URL}/about)`,
    `- [Book a Workflow Assessment](${SITE_URL}/contact)`,
    `- [Privacy](${SITE_URL}/privacy)`,
    `- [Terms](${SITE_URL}/terms)`,
    "",
    `Contact: ${site.contact.email}`,
    "",
  ];
  return lines.join("\n");
}

export function GET() {
  return new Response(buildLlmsTxt(), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
