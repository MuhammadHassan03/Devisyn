import Link from "next/link";
import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { cx } from "@/lib/cx";
import styles from "./Button.module.css";

type Variant = "primary" | "secondary" | "lime" | "ghost-dark";

interface Common {
  variant?: Variant;
  size?: "md" | "lg";
  arrow?: boolean;
  block?: boolean;
  className?: string;
  children: ReactNode;
}

type AsLink = Common & { href: string } & Omit<ComponentPropsWithoutRef<"a">, "href" | "className" | "children">;
type AsButton = Common & { href?: undefined } & Omit<ComponentPropsWithoutRef<"button">, "className" | "children">;

export function Arrow({ className }: { className?: string }) {
  return (
    <svg className={className} width="16" height="16" viewBox="0 0 16 16" aria-hidden="true" fill="none">
      <path d="M2 8h11M9 3.5 13.5 8 9 12.5" stroke="currentColor" strokeWidth="1.5" />
    </svg>
  );
}

/** Links render as <a> (internal links via next/link); everything else as <button>. */
export function Button(props: AsLink | AsButton) {
  const { variant = "primary", size = "md", arrow = false, block = false, className, children, ...rest } = props;
  const classes = cx(styles.btn, styles[variant], styles[size], block && styles.block, className);
  const inner = (
    <>
      <span>{children}</span>
      {arrow && <Arrow className={styles.arrow} />}
    </>
  );

  if (typeof rest.href === "string") {
    const { href, ...anchor } = rest as AsLink;
    const external = /^(https?:|mailto:|tel:)/.test(href);
    return external ? (
      <a href={href} className={classes} {...anchor}>
        {inner}
      </a>
    ) : (
      <Link href={href} className={classes} {...anchor}>
        {inner}
      </Link>
    );
  }

  return (
    <button className={classes} {...(rest as Omit<AsButton, keyof Common>)}>
      {inner}
    </button>
  );
}

/** Understated text link with an arrow, for tertiary actions. */
export function TextLink({ href, children, className }: { href: string; children: ReactNode; className?: string }) {
  return (
    <Link href={href} className={cx(styles.textLink, className)}>
      <span>{children}</span>
      <Arrow className={styles.arrow} />
    </Link>
  );
}
