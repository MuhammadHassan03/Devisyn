import type { Metadata } from "next";
import { connections, solutions } from "@/content/solutions";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { ProductDemos } from "@/components/demos/ProductDemos";
import { JsonLd } from "@/components/ui/JsonLd";
import { SectionHead } from "@/components/ui/SectionHead";
import { breadcrumbJsonLd, solutionsJsonLd } from "@/lib/jsonld";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Solutions: AI automation for customer, internal and sales operations",
  description:
    "AI voice receptionists, enquiry handling, booking, document processing, CRM sync, quote follow-up and reporting. Three systems that take the manual work out of a growing business.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={solutionsJsonLd()} />
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Solutions", path: "/solutions" }])} />

      <PageIntro
        label="Solutions"
        title={
          <>
            Three systems that take the manual work <em>out of your week.</em>
          </>
        }
        intro="Each system is a set of proven building blocks: AI agents, language-model workflows, voice and integrations with the tools you already use. We combine them around how your business actually runs."
      >
        <nav aria-label="Solution categories" className={styles.jump}>
          <ul>
            {solutions.map((s) => (
              <li key={s.id}>
                <a href={`#${s.id}`}>
                  <span className={styles.jumpLetter}>{s.index}</span>
                  <span>{s.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </PageIntro>

      {solutions.map((cat) => (
        <section key={cat.id} id={cat.id} className={cx("section", styles.cat)} aria-labelledby={`${cat.id}-title`}>
          <div className={cx("container grid", styles.catGrid)}>
            <header className={styles.catHead}>
              <span className={styles.letter} aria-hidden="true">
                {cat.index}
              </span>
              <h2 id={`${cat.id}-title`} className="h2">
                {cat.name}
              </h2>
              <p className={styles.catIntro}>{cat.intro}</p>
              <div className={styles.outcome}>
                <p className="label">The outcome</p>
                <p>{cat.outcome}</p>
              </div>
            </header>

            <ol className={styles.caps}>
              {cat.capabilities.map((c, i) => (
                <li key={c.id} id={c.id} className={styles.cap} data-reveal>
                  <div className={styles.capHead}>
                    <span className={cx("label", styles.capN)}>
                      {cat.index}.{i + 1}
                    </span>
                    <h3 className="h3">{c.name}</h3>
                  </div>
                  <p className={styles.capSummary}>{c.summary}</p>
                  <div className={styles.capBody}>
                    <div>
                      <p className={cx("label", styles.capLabel)}>What it does</p>
                      <ul className={styles.does}>
                        {c.does.map((d) => (
                          <li key={d}>{d}</li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <p className={cx("label", styles.capLabel)}>What it replaces</p>
                      <p className={styles.replaces}>{c.replaces}</p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>
      ))}

      <section className="section on-ink" data-theme="ink" aria-labelledby="sol-demos-title">
        <div className="container">
          <SectionHead
            label="See it work"
            title="One system from each category, running."
            intro="Simulated with example data so you can see every step a request goes through."
            id="sol-demos-title"
          />
          <ProductDemos />
        </div>
      </section>

      <section className="section" aria-labelledby="connect-title">
        <div className="container">
          <SectionHead
            label="Integrations"
            title="Built around the tools you already use."
            intro="We connect to existing systems wherever they allow it, so your team doesn't have to learn new software. Not sure about yours? We check during the assessment."
            id="connect-title"
          />
          <div className="grid">
            <ul className={styles.connections}>
              {connections.map((c, i) => (
                <li key={c}>
                  <span className="label">{String(i + 1).padStart(2, "0")}</span>
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand secondary={false} />
    </>
  );
}
