import Link from "next/link";
import { home } from "@/content/home";
import { solutions } from "@/content/solutions";
import { SectionHead } from "@/components/ui/SectionHead";
import { Arrow } from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import styles from "./Systems.module.css";

export function Systems() {
  const { label, title, intro } = home.systems;
  return (
    <section className={cx("section", styles.section)} aria-labelledby="systems-title">
      <div className="container">
        <SectionHead index="02" label={label} title={title} intro={intro} id="systems-title" />

        <ol className={styles.cols}>
          {solutions.map((cat, i) => (
            <li key={cat.id} className={styles.col} data-reveal style={{ "--d": i } as React.CSSProperties}>
              <div className={styles.colHead}>
                <span className={styles.letter} aria-hidden="true">
                  {cat.index}
                </span>
                <h3 className="h3">{cat.name}</h3>
                <p className={styles.short}>{cat.short}</p>
              </div>
              <ul className={styles.caps}>
                {cat.capabilities.map((c) => (
                  <li key={c.id}>
                    <Link href={`/solutions#${c.id}`}>{c.name}</Link>
                  </li>
                ))}
              </ul>
              <Link href={`/solutions#${cat.id}`} className={styles.more}>
                Explore {cat.name}
                <Arrow />
              </Link>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
