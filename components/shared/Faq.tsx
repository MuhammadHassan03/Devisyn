import styles from "./Faq.module.css";

/** Native <details> accordion: keyboard and screen reader support without JavaScript. */
export function Faq({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className={styles.list}>
      {items.map((item) => (
        <details key={item.q} className={styles.item}>
          <summary className={styles.q}>
            <span>{item.q}</span>
            <span className={styles.icon} aria-hidden="true" />
          </summary>
          <p className={styles.a}>{item.a}</p>
        </details>
      ))}
    </div>
  );
}
