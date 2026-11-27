import type { ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./SectionHead.module.css";

interface Props {
  index?: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  /** heading level; sections default to h2 */
  as?: "h1" | "h2";
  id?: string;
  className?: string;
  children?: ReactNode;
}

/** Asymmetric section header: mono label in the left rail, serif title and intro to the right. */
export function SectionHead({ index, label, title, intro, as: Tag = "h2", id, className, children }: Props) {
  return (
    <header className={cx("grid", styles.head, className)}>
      <p className={cx("label", styles.label)} data-reveal>
        {index && <span className={styles.index}>{index}</span>}
        {label}
      </p>
      <div className={styles.body}>
        <Tag id={id} className={cx(Tag === "h1" ? styles.h1 : "h2", "display")} data-reveal>
          {title}
        </Tag>
        {intro && (
          <p className={cx("lede", styles.intro)} data-reveal style={{ "--d": 1 } as React.CSSProperties}>
            {intro}
          </p>
        )}
        {children}
      </div>
    </header>
  );
}
