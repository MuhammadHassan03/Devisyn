import type { Metadata } from "next";
import { principles, processFaq } from "@/content/process";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Faq } from "@/components/shared/Faq";
import { ProcessSteps } from "@/components/shared/ProcessSteps";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHead } from "@/components/ui/SectionHead";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "How We Work: from Workflow Assessment to a running system",
  description:
    "Four clear phases: a free Workflow Assessment, a design you sign off, build and integration, then ongoing support. Fixed scope and price before any build starts.",
  alternates: { canonical: "/how-we-work" },
};

const assessment = [
  { title: "Before the call", text: "A short form so we understand your business, your team and the tools you use." },
  { title: "On the call", text: "45 minutes walking through how enquiries, jobs and admin actually move through your business today." },
  { title: "Afterwards", text: "A written summary: the two or three automations we'd prioritise, what each would involve, and what we'd leave alone." },
];

export default function HowWeWorkPage() {
  return (
    <>
      <JsonLd data={faqJsonLd(processFaq)} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "How We Work", path: "/how-we-work" }])} />

      <PageIntro
        label="How we work"
        title={
          <>
            Clear steps. Fixed scope. <em>No surprises.</em>
          </>
        }
        intro="Automation projects fail when they start with technology instead of the work. Ours start with how your business runs today, and nothing is built until you've seen and approved the plan."
      />

      <section className={cx("section rule", styles.phases)} aria-labelledby="phases-title">
        <div className="container">
          <h2 id="phases-title" className="sr-only">
            The four phases
          </h2>
          <ProcessSteps detailed />
        </div>
      </section>

      <section className={cx("section", styles.assessment)} aria-labelledby="assess-title">
        <div className="container">
          <SectionHead
            index="01"
            label="The first step"
            title="What happens in a Workflow Assessment."
            intro="It's free, it takes about an hour of your time, and the written summary is yours to keep whether or not we work together."
            id="assess-title"
          />
          <div className="grid">
            <ol className={styles.assessList}>
              {assessment.map((a, i) => (
                <li key={a.title} data-reveal style={{ "--d": i } as React.CSSProperties}>
                  <span className={cx("label", styles.n)}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h3">{a.title}</h3>
                  <p>{a.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section on-ink" data-theme="ink" aria-labelledby="principles-title">
        <div className="container">
          <SectionHead index="02" label="Principles" title="How we make decisions on your behalf." id="principles-title" />
          <div className="grid">
            <ol className={styles.principles}>
              {principles.map((p, i) => (
                <li key={p.title} data-reveal style={{ "--d": i } as React.CSSProperties}>
                  <h3 className={styles.pTitle}>{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="faq-title">
        <div className="container">
          <SectionHead index="03" label="Questions" title="What people ask before they start." id="faq-title" />
          <div className="grid">
            <div className={styles.faq}>
              <Faq items={processFaq} />
            </div>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
