import Link from "next/link";
import { industries } from "@/content/industries";
import { site } from "@/content/site";
import { solutions } from "@/content/solutions";
import { Logo } from "@/components/ui/Logo";
import { cx } from "@/lib/cx";
import styles from "./SiteFooter.module.css";

const columns = [
  {
    title: "Solutions",
    links: solutions.map((s) => ({ label: s.name, href: `/solutions#${s.id}` })),
  },
  {
    title: "Industries",
    links: industries.map((i) => ({ label: i.name, href: `/industries/${i.slug}` })),
  },
  {
    title: "Company",
    links: [
      { label: "How We Work", href: "/how-we-work" },
      { label: "About", href: "/about" },
      { label: "Book an Assessment", href: "/contact" },
    ],
  },
];

export function SiteFooter() {
  const { contact, footer, legal } = site;
  return (
    <footer className={cx("on-ink", styles.footer)} data-theme="ink">
      <div className="container">
        <div className={cx("grid", styles.top)}>
          <div className={styles.brand}>
            <Link href="/" aria-label={`${site.name}, home`} className={styles.logo}>
              <Logo tone="paper" />
            </Link>
            <p className={cx("display", styles.statement)}>{footer.statement}</p>
          </div>

          {columns.map((col) => (
            <nav key={col.title} aria-label={col.title} className={styles.col}>
              <p className={cx("label", styles.colTitle)}>{col.title}</p>
              <ul>
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href}>{l.label}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className={styles.col}>
            <p className={cx("label", styles.colTitle)}>Contact</p>
            <ul>
              <li>
                <a href={`mailto:${contact.email}`}>{contact.email}</a>
              </li>
              <li>
                <a href={contact.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
              <li>
                <a href={contact.instagram} target="_blank" rel="noopener noreferrer">
                  Instagram<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.bottom}>
          <p>{footer.copyright}</p>
          <ul>
            <li>
              <Link href="/privacy">{legal.privacy.title}</Link>
            </li>
            <li>
              <Link href="/terms">{legal.terms.title}</Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
