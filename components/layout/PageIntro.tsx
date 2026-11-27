import Link from "next/link";
import type { ReactNode } from "react";
import { SectionHead } from "@/components/ui/SectionHead";
import { cx } from "@/lib/cx";
import styles from "./PageIntro.module.css";

interface Props {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  /** optional breadcrumb trail, last item is the current page */
  crumbs?: { name: string; href: string }[];
  children?: ReactNode;
}

/** Top of every inner page: breadcrumb, mono label, h1 and intro on the asymmetric grid. */
export function PageIntro({ label, title, intro, crumbs, children }: Props) {
  return (
    <section className={styles.intro}>
      <div className="container">
        {crumbs && (
          <nav aria-label="Breadcrumb" className={styles.crumbs}>
            <ol>
              {crumbs.map((c, i) => (
                <li key={c.href}>
                  {i < crumbs.length - 1 ? <Link href={c.href}>{c.name}</Link> : <span aria-current="page">{c.name}</span>}
                </li>
              ))}
            </ol>
          </nav>
        )}
        <SectionHead as="h1" label={label} title={title} intro={intro} className={cx(styles.head)}>
          {children}
        </SectionHead>
      </div>
    </section>
  );
}
