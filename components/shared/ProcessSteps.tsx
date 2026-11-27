import { phases } from "@/content/process";
import { cx } from "@/lib/cx";
import styles from "./ProcessSteps.module.css";

/** The four phases. Compact on the homepage, with full detail on How We Work. */
export function ProcessSteps({ detailed = false }: { detailed?: boolean }) {
  return (
    <ol className={cx(styles.steps, detailed && styles.detailed)}>
      {phases.map((p, i) => (
        <li key={p.n} className={styles.step} data-reveal style={{ "--d": i } as React.CSSProperties}>
          <div className={styles.marker} aria-hidden="true">
            <span className={styles.node} />
          </div>
          <p className={cx("label", styles.n)}>Phase {p.n}</p>
          <h3 className={styles.name}>{p.name}</h3>
          <p className={styles.summary}>{p.summary}</p>

          {detailed && (
            <>
              <ul className={styles.happens}>
                {p.happens.map((h) => (
                  <li key={h}>{h}</li>
                ))}
              </ul>
              <dl className={styles.meta}>
                <div>
                  <dt className="label">You get</dt>
                  <dd>{p.youGet}</dd>
                </div>
                <div>
                  <dt className="label">Your time</dt>
                  <dd>{p.yourTime}</dd>
                </div>
              </dl>
            </>
          )}
        </li>
      ))}
    </ol>
  );
}
