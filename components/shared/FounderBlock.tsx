import { site } from "@/content/site";
import { cx } from "@/lib/cx";
import styles from "./FounderBlock.module.css";

/** Founder introduction: a text byline in the left rail, the story on the right. No photo. */
export function FounderBlock({ full = false }: { full?: boolean }) {
  const f = site.founder;
  return (
    <div className={cx("grid", styles.wrap)}>
      <p className={styles.byline} data-reveal>
        <span className={styles.capName}>{f.name}</span>
        <span className="label">{f.role}</span>
      </p>

      <div className={styles.text}>
        <blockquote className={cx("display", styles.quote)} data-reveal>
          <p>“{f.intro}”</p>
        </blockquote>
        {(full ? f.paragraphs : f.paragraphs.slice(0, 2)).map((p, i) => (
          <p key={p} className={styles.para} data-reveal style={{ "--d": i + 1 } as React.CSSProperties}>
            {p}
          </p>
        ))}
        <dl className={styles.facts} data-reveal>
          {f.facts.map((fact) => (
            <div key={fact.label}>
              <dt className="label">{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
        {f.linkedin && (
          <a href={f.linkedin} className={styles.link} target="_blank" rel="noopener noreferrer">
            {f.name} on LinkedIn<span className="sr-only"> (opens in a new tab)</span>
          </a>
        )}
      </div>
    </div>
  );
}
