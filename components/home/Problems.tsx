import { home } from "@/content/home";
import { SectionHead } from "@/components/ui/SectionHead";
import { cx } from "@/lib/cx";
import styles from "./Problems.module.css";

export function Problems() {
  const { label, title, intro, items } = home.problems;
  return (
    <section className={cx("section rule", styles.section)} aria-labelledby="problems-title">
      <div className="container">
        <SectionHead index="01" label={label} title={title} intro={intro} id="problems-title" />

        <div className="grid">
          <div className={styles.tableWrap}>
            <div className={cx("label", styles.headRow)} aria-hidden="true">
              <span>Today</span>
              <span>With automation</span>
            </div>
            <ol className={styles.list}>
              {items.map((item, i) => (
                <li key={item.problem} className={styles.row} data-reveal style={{ "--d": i } as React.CSSProperties}>
                  <span className={cx("label", styles.n)}>{String(i + 1).padStart(2, "0")}</span>
                  <p className={styles.problem}>
                    <span className="sr-only">Today: </span>
                    {item.problem}
                  </p>
                  <p className={styles.fix}>
                    <span className="sr-only">With automation: </span>
                    <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
                      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />
                    </svg>
                    {item.fix}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
