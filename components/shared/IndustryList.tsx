import Link from "next/link";
import { industries } from "@/content/industries";
import { Arrow } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import styles from "./IndustryList.module.css";

/** Ruled index of industries. `detailed` adds the headline and example automations (Industries page). */
export function IndustryList({ detailed = false, headingLevel = 3 }: { detailed?: boolean; headingLevel?: 2 | 3 }) {
  const H = headingLevel === 2 ? "h2" : "h3";
  return (
    <ol className={cx(styles.list, detailed && styles.detailed)}>
      {industries.map((ind, i) => (
        <li key={ind.slug} className={styles.item} data-reveal style={{ "--d": i } as React.CSSProperties}>
          <Link href={`/industries/${ind.slug}`} className={styles.row}>
            <span className={cx("label", styles.index)}>{ind.index}</span>
            <span className={styles.main}>
              <H className={styles.name}>{ind.name}</H>
              <span className={cx("label", styles.sectors)}>{ind.sectors.join(" · ")}</span>
            </span>
            <span className={styles.short}>{detailed ? ind.headline : ind.short}</span>
            <span className={styles.go} aria-hidden="true">
              <Arrow />
            </span>
          </Link>
          {detailed && (
            <ul className={styles.examples} aria-label={`Example automations for ${ind.name}`}>
              {ind.automations.slice(0, 3).map((a) => (
                <li key={a.title}>{a.title}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ol>
  );
}
