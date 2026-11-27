import { site, type LegalDoc } from "@/content/site";
import { cx } from "@/lib/cx";
import styles from "./LegalPage.module.css";

/** Shared layout for the plain-text Privacy and Terms pages. */
export function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <article className={cx("container grid", styles.page)}>
      <header className={styles.head}>
        <p className={cx("label", styles.updated)}>{site.legal.updated}</p>
        <h1 className={cx("display", styles.title)}>{doc.title}</h1>
      </header>
      <div className={styles.body}>
        {doc.sections.map((section) => (
          <section key={section.heading} className={styles.section}>
            <h2 className={styles.heading}>{section.heading}</h2>
            {section.body.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}
      </div>
    </article>
  );
}
