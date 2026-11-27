# Devisyn redesign: audit, strategy and design system

## 1. Audit of the previous site

| Area | Finding | Decision |
| --- | --- | --- |
| Framework | Next.js 16 App Router, React 19, TypeScript, CSS Modules | Keep |
| Lead capture | `/api/lead`: shared validation, honeypot, 5/10 min rate limit, Google Sheet + Resend delivery, UTM capture, `generate_lead` GA event | Keep, extend with an optional "message" field and London timestamps |
| SEO | sitemap, robots (answer-engine crawlers allowed), manifest, `llms.txt`, JSON-LD, OG images, canonical URLs from `NEXT_PUBLIC_SITE_URL` | Keep, rebuild for multi-page |
| Legal | `/privacy`, `/terms` | Keep, update for UK |
| Booking link | `NEXT_PUBLIC_BOOKING_URL` shows an optional booking button | Keep, used on Contact |
| Positioning | One-page, US-only "missed-call text-back" product with USD plans | Replace: broader automation studio, UK first |
| Proof | Third-party US call statistics | Removed. Not ours, not UK, and the brief asks for no borrowed numbers |
| Visual | Cream, mint, peach, lilac, hard offset shadows, rounded cards everywhere | Replace |
| Motion | GSAP + Lenis (~45 KB gz) for reveals and smooth scroll | Removed. CSS + one IntersectionObserver |

## 2. Strategy

**Audience.** Owners and operations leads of 5 to 100 person businesses in the UK: trades, property, professional services, appointment businesses. They are not buying "AI". They are buying back hours and fewer dropped balls.

**Message hierarchy.**
1. Less manual work. More business moving forward.
2. We build AI-powered systems that automate customer communication, operations and repetitive workflows.
3. Proof by showing, not claiming: working, clearly labelled simulated demos of the interfaces we build.
4. Low-risk first step: the Workflow Assessment.

**Conversion path.** Every page ends in the same primary action, *Book a Workflow Assessment* (`/contact`). Secondary action is *Explore Our Solutions* (`/solutions`). The header CTA is persistent.

**Trust without fabrication.** No testimonials, logos, statistics or case studies. Trust comes from: specific service descriptions, a visible process with what the client gets at each stage, an honest founder section, labelled demos, and a stated commitment to publish results only with client permission.

## 3. Sitemap

```
/                         Home
/solutions                Three systems: Customer Operations, Internal Operations, Sales & Growth
/industries               Index
/industries/[slug]        home-services, property, professional-services, local-services (one template)
/how-we-work              Process, the assessment, principles, FAQ
/about                    Studio, founder, principles
/contact                  Book a Workflow Assessment (form)
/privacy, /terms          Legal
```

## 4. Design system

**Concept: "Operating manual".** The site reads like a well-made technical publication: ruled lines, numbered sections, mono labels, editorial serif headlines, and product interfaces as the hero imagery. Restraint is the brand.

**Colour** (`styles/tokens.css`)

| Token | Value | Use |
| --- | --- | --- |
| `--paper` | `#F3F0E8` | Page background, warm off-white |
| `--paper-2` | `#EAE6DB` | Alternate bands, interface chrome |
| `--surface` | `#FBFAF6` | Interface panels |
| `--ink` | `#151513` | Text, dark bands |
| `--ink-2` | `#3A3934` | Body text |
| `--muted` | `#6A665C` | Secondary text (4.9:1 on paper) |
| `--line` | `rgb(21 21 19 / .14)` | Rules and dividers |
| `--lime` | `#CFF25C` | Accent fill, only on dark or as a highlight block |
| `--green` | `#3D6B1F` | Accent text on light backgrounds (6.1:1) |
| `--signal` | `#B5532A` | "Manual / missed" states in demos |

The lime is used in under 5% of any screen: status dots, the active path in the workflow diagram, one CTA fill on dark.

**Type**
- Display: *Newsreader* (variable serif, optical sizes) for headlines. Editorial, not "tech".
- Text/UI: *Inter Tight*.
- System: *JetBrains Mono* for labels, indices, timestamps and interface data.
- Scale: fluid `clamp()` steps `--fs-hero`, `--fs-h1`, `--fs-h2`, `--fs-h3`, `--fs-lede`, `--fs-body`, `--fs-small`, `--fs-label`.

**Layout.** 12-column grid, 1320px container, generous section spacing (`--section` 96 to 160px). Asymmetry by default: headings on 4 to 5 columns, content on 7. Dividers are 1px rules, not boxes. Radius is 2px for controls and 6px for product interfaces only.

**Components.** `Button` (primary, secondary, on-dark), `Label` (mono index + text), `SectionHead`, `Reveal`, `SiteHeader`, `SiteFooter`, `CtaBand`, `WorkflowDiagram`, `ProductDemos`, `IndustryTemplate`, `ProcessSteps`, `FounderBlock`, `Faq` (native `<details>`), `LeadForm`.

**Motion.** Short, functional: 600ms expo-out reveals, a signal travelling along the workflow diagram, demos that play step by step. Everything respects `prefers-reduced-motion` (content shown in its final state, no loops). No scroll-jacking.

## 5. Implementation plan

1. Tokens + globals, fonts, layout shell (header, footer, skip link, reveal observer).
2. Content files: `content/site.ts` (global), `solutions.ts`, `industries.ts`, `process.ts`.
3. Homepage sections.
4. Solutions, Industries index + template, How We Work, About, Contact, 404, legal.
5. SEO: per-page metadata, sitemap, JSON-LD per page, `llms.txt`.
6. Verify: `tsc`, `next build`, link crawl, viewport checks at 375 / 768 / 1440, keyboard and reduced-motion pass.
