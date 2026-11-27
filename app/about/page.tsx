import type { Metadata } from "next";
import { principles } from "@/content/process";
import { site } from "@/content/site";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { FounderBlock } from "@/components/shared/FounderBlock";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHead } from "@/components/ui/SectionHead";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "About",
  description: `Devisyn is an AI automation studio founded by ${site.founder.name}. We design, build and support automation systems for growing businesses in the UK and internationally.`,
  alternates: { canonical: "/about" },
};

const story = [
  {
    title: "Why we exist",
    text: "Small and growing businesses are where automation makes the biggest difference, and where it's hardest to get right. Off-the-shelf tools rarely fit how a real business works, and enterprise consultancies aren't built for a 12-person team. Devisyn sits in between: engineering-led, practical, and focused on the work that actually costs you time.",
  },
  {
    title: "What we build",
    text: "Systems, not experiments. AI agents and language-model workflows where they genuinely help, plain automation where that's enough, and careful integration with the tools you already rely on. Everything is documented, monitored and yours.",
  },
  {
    title: "How we measure success",
    text: "In hours returned, enquiries answered and revenue that didn't slip away, measured against how things worked before. When clients agree, we'll publish those results here, with their names on them.",
  },
];

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "About", path: "/about" }])} />
      <PageIntro
        label="About"
        title={
          <>
            A small studio building <em>serious systems.</em>
          </>
        }
        intro={site.description}
      />

      <section className="section rule" aria-labelledby="story-title">
        <div className="container">
          <h2 id="story-title" className="sr-only">
            Our story
          </h2>
          <div className="grid">
            <ol className={styles.story}>
              {story.map((s, i) => (
                <li key={s.title} data-reveal style={{ "--d": i } as React.CSSProperties}>
                  <span className={cx("label", styles.n)}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className={styles.storyTitle}>{s.title}</h3>
                  <p>{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={cx("section", styles.founder)} aria-labelledby="founder-title">
        <div className="container">
          <SectionHead label="Founder" title="The person behind the work." id="founder-title" />
          <FounderBlock full />
        </div>
      </section>

      <section className="section" aria-labelledby="values-title">
        <div className="container">
          <SectionHead label="Principles" title="What you can hold us to." id="values-title" />
          <div className="grid">
            <ol className={styles.values}>
              {principles.map((p, i) => (
                <li key={p.title} data-reveal>
                  <span className={cx("label", styles.n)}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h3">{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
