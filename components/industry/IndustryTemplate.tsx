import Link from "next/link";
import { industries, type Actor, type Industry } from "@/content/industries";
import { solutions } from "@/content/solutions";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { Faq } from "@/components/shared/Faq";
import { Arrow } from "@/components/ui/Button";
import { SectionHead } from "@/components/ui/SectionHead";
import { cx } from "@/lib/cx";
import styles from "./IndustryTemplate.module.css";

const LANES: Actor[] = ["Customer", "System", "Your team"];
const categoryName = (id: string) => solutions.find((s) => s.id === id)?.name ?? "";

/** One template for every industry page; all copy comes from content/industries.ts. */
export function IndustryTemplate({ industry }: { industry: Industry }) {
  const others = industries.filter((i) => i.slug !== industry.slug);

  return (
    <>
      <PageIntro
        label={`Industry ${industry.index}`}
        title={industry.headline}
        intro={industry.intro}
        crumbs={[
          { name: "Home", href: "/" },
          { name: "Industries", href: "/industries" },
          { name: industry.name, href: `/industries/${industry.slug}` },
        ]}
      >
        <ul className={styles.sectors} aria-label="Sectors">
          {industry.sectors.map((s) => (
            <li key={s} className="label">
              {s}
            </li>
          ))}
        </ul>
      </PageIntro>

      <section className="section rule" aria-labelledby="pains-title">
        <div className="container">
          <SectionHead index="01" label="Where the hours go" title={`What slows ${industry.name.toLowerCase()} businesses down.`} id="pains-title" />
          <div className="grid">
            <ol className={styles.pains}>
              {industry.pains.map((p, i) => (
                <li key={p.title} data-reveal style={{ "--d": i } as React.CSSProperties}>
                  <span className={cx("label", styles.painN)}>{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="h3">{p.title}</h3>
                  <p>{p.text}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className={cx("section", styles.autoSection)} aria-labelledby="auto-title">
        <div className="container">
          <SectionHead
            index="02"
            label="What we automate"
            title="Systems we build for this sector."
            intro="Examples, not a fixed package. The assessment decides which of these, if any, are worth doing first for your business."
            id="auto-title"
          />
          <div className="grid">
            <ol className={styles.autos}>
              {industry.automations.map((a) => (
                <li key={a.title} className={styles.auto} data-reveal>
                  <h3 className={styles.autoTitle}>{a.title}</h3>
                  <p className={styles.autoText}>{a.text}</p>
                  <Link href={`/solutions#${a.category}`} className={cx("label", styles.autoCat)}>
                    {categoryName(a.category)}
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="section on-ink" data-theme="ink" aria-labelledby="flow-title">
        <div className="container">
          <SectionHead index="03" label="Example workflow" title={industry.workflow.title} intro="An illustrative example of who does what, step by step." id="flow-title" />
          <div className="grid">
            <div className={styles.flowWrap}>
              <div className={styles.lanes} aria-hidden="true">
                {LANES.map((l) => (
                  <span key={l} className="label">
                    {l}
                  </span>
                ))}
              </div>
              <ol className={styles.flow}>
                {industry.workflow.steps.map((s, i) => (
                  <li
                    key={s.text}
                    className={cx(styles.step, s.actor === "System" && styles.stepSystem)}
                    style={{ "--lane": LANES.indexOf(s.actor), "--d": i } as React.CSSProperties}
                    data-reveal
                  >
                    <span className={cx("label", styles.stepActor)}>
                      {String(i + 1).padStart(2, "0")} · {s.actor}
                    </span>
                    <p>{s.text}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="ind-faq-title">
        <div className="container">
          <SectionHead index="04" label="Questions" title={`Common questions from ${industry.name.toLowerCase()} businesses.`} id="ind-faq-title" />
          <div className="grid">
            <div className={styles.faq}>
              <Faq items={industry.faq} />
            </div>
          </div>
        </div>
      </section>

      <nav className={cx("rule", styles.others)} aria-label="Other industries">
        <div className="container">
          <p className={cx("label", styles.othersLabel)}>Other industries</p>
          <ul>
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/industries/${o.slug}`}>
                  <span>{o.name}</span>
                  <Arrow />
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      <CtaBand
        title={
          <>
            See what your {industry.name.toLowerCase()} business <em>could stop doing by hand.</em>
          </>
        }
      />
    </>
  );
}
