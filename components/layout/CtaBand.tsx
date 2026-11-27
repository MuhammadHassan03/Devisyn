import type { ReactNode } from "react";
import { CTA } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import styles from "./CtaBand.module.css";

interface Props {
  title?: ReactNode;
  text?: string;
  /** hide the secondary CTA, e.g. on the Solutions page itself */
  secondary?: boolean;
}

/** Closing call to action used at the end of every page. */
export function CtaBand({
  title = (
    <>
      Find the hours your business <em>is losing</em> every week.
    </>
  ),
  text = "In a free Workflow Assessment we map how work moves through your business and show you which tasks are worth automating first. You keep the written summary either way.",
  secondary = true,
}: Props) {
  return (
    <section className={cx("on-ink", styles.band)} data-theme="ink" aria-labelledby="cta-title">
      <div className={cx("container grid", styles.inner)}>
        <p className={cx("label", styles.label)} data-reveal>
          <span className={styles.dot} aria-hidden="true" />
          Next step
        </p>
        <h2 id="cta-title" className={cx("display", styles.title)} data-reveal>
          {title}
        </h2>
        <div className={styles.side} data-reveal style={{ "--d": 1 } as React.CSSProperties}>
          <p className={styles.text}>{text}</p>
          <div className={styles.actions}>
            <Button href={CTA.primary.href} variant="lime" size="lg" arrow>
              {CTA.primary.label}
            </Button>
            {secondary && (
              <Button href={CTA.secondary.href} variant="ghost-dark" size="lg">
                {CTA.secondary.label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
