import { SITE_URL, site } from "@/content/site";
import type { Industry } from "@/content/industries";
import { industries } from "@/content/industries";
import { solutions } from "@/content/solutions";

const ORG_ID = `${SITE_URL}/#organization`;
const PROVIDER_ID = `${SITE_URL}/#service-provider`;

/** Site-wide graph: organisation, website and the service provider. Built from content so it never drifts. */
export function organizationJsonLd() {
  const { name, description, contact, founder } = site;
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": ORG_ID,
        name,
        url: SITE_URL,
        email: contact.email,
        sameAs: [contact.linkedin, contact.instagram],
        logo: `${SITE_URL}/icon-512.png`,
        description,
        founder: {
          "@type": "Person",
          name: founder.name,
          jobTitle: founder.role,
          ...(founder.linkedin ? { sameAs: [founder.linkedin] } : {}),
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name,
        publisher: { "@id": ORG_ID },
        inLanguage: "en-GB",
      },
      {
        "@type": "ProfessionalService",
        "@id": PROVIDER_ID,
        name,
        url: SITE_URL,
        description,
        parentOrganization: { "@id": ORG_ID },
        areaServed: [{ "@type": "Country", name: "United Kingdom" }, "Worldwide"],
        email: contact.email,
        knowsAbout: ["AI agents", "Workflow automation", "Voice AI", "Business process automation", "LLM workflows"],
        audience: industries.map((i) => ({ "@type": "BusinessAudience", audienceType: `${i.name}: ${i.sectors.join(", ")}` })),
      },
    ],
  };
}

export function solutionsJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": solutions.flatMap((cat) =>
      cat.capabilities.map((c) => ({
        "@type": "Service",
        "@id": `${SITE_URL}/solutions#${c.id}`,
        name: c.name,
        category: cat.name,
        description: `${c.summary} ${c.does.join(". ")}.`,
        provider: { "@id": PROVIDER_ID },
        areaServed: "United Kingdom",
        url: `${SITE_URL}/solutions#${c.id}`,
      })),
    ),
  };
}

export function faqJsonLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map(({ q, a }) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })),
  };
}

export function breadcrumbJsonLd(trail: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({ "@type": "ListItem", position: i + 1, name: t.name, item: `${SITE_URL}${t.path}` })),
  };
}

export function industryJsonLd(industry: Industry) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${SITE_URL}/industries/${industry.slug}#service`,
    name: `AI automation for ${industry.name.toLowerCase()}`,
    description: industry.metaDescription,
    provider: { "@id": PROVIDER_ID },
    areaServed: "United Kingdom",
    audience: { "@type": "BusinessAudience", audienceType: industry.sectors.join(", ") },
    url: `${SITE_URL}/industries/${industry.slug}`,
  };
}
