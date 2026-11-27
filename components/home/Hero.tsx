import Link from "next/link";
import { industries } from "@/content/industries";
import { CTA } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { WorkflowDiagram } from "./WorkflowDiagram";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={cx("container grid", styles.top)}>
        <p className={cx("label", styles.eyebrow)}>
          <span className={styles.dot} aria-hidden="true" />
          AI automation studio · United Kingdom
        </p>

        <h1 id="hero-title" className={cx("display", styles.title)}>
          Less manual work. <em>More business moving forward.</em>
        </h1>

        <div className={styles.copy}>
          <p className="lede">
            We build AI-powered systems that automate customer communication, operations and repetitive workflows for growing
            businesses.
          </p>
          <div className={styles.actions}>
            <Button href={CTA.primary.href} size="lg" arrow>
              {CTA.primary.label}
            </Button>
            <Button href={CTA.secondary.href} size="lg" variant="secondary">
              {CTA.secondary.label}
            </Button>
          </div>
        </div>

        <dl className={styles.meta}>
          <div>
            <dt className="label">Built for</dt>
            <dd>
              {industries.map((i, n) => (
                <span key={i.slug}>
                  <Link href={`/industries/${i.slug}`}>{i.name}</Link>
                  {n < industries.length - 1 ? ", " : ""}
                </span>
              ))}
            </dd>
          </div>
          <div>
            <dt className="label">We automate</dt>
            <dd>Calls, enquiries, bookings, documents, follow-ups and reporting</dd>
          </div>
        </dl>
      </div>

      <div className={cx("container", styles.visual)}>
        <WorkflowDiagram />
      </div>
    </section>
  );
}
