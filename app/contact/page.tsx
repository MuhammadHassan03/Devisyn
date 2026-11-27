import type { Metadata } from "next";
import { BOOKING_URL, site } from "@/content/site";
import { LeadForm } from "@/components/forms/LeadForm";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import { cx } from "@/lib/cx";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Book a Workflow Assessment",
  description:
    "Book a free Workflow Assessment with Devisyn. We map how work moves through your business and show you which tasks are worth automating first.",
  alternates: { canonical: "/contact" },
};

const next = [
  { title: "We reply within one working day", text: "To arrange a 45-minute call at a time that suits you." },
  { title: "We map your workflows together", text: "How enquiries, jobs and admin move through your business today." },
  { title: "You get a written summary", text: "The automations worth doing first, and what each would involve. Yours to keep." },
];

export default function ContactPage() {
  const { email } = site.contact;
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Book an Assessment", path: "/contact" }])} />
      <section className={styles.page} aria-labelledby="contact-title">
        <div className={cx("container grid", styles.grid)}>
          <div className={styles.side}>
            <p className={cx("label", styles.label)}>
              <span className={styles.dot} aria-hidden="true" />
              Free · About an hour · No obligation
            </p>
            <h1 id="contact-title" className={cx("display", styles.title)}>
              Book a Workflow <em>Assessment.</em>
            </h1>
            <p className="lede">Tell us a little about your business. We&apos;ll come to the call prepared, and leave you with a clear view of what&apos;s worth automating.</p>

            <ol className={styles.next} aria-label="What happens next">
              {next.map((n, i) => (
                <li key={n.title}>
                  <span className={cx("label", styles.n)}>{String(i + 1).padStart(2, "0")}</span>
                  <div>
                    <p className={styles.nTitle}>{n.title}</p>
                    <p className={styles.nText}>{n.text}</p>
                  </div>
                </li>
              ))}
            </ol>

            <dl className={styles.direct}>
              <div>
                <dt className="label">Prefer email?</dt>
                <dd>
                  <a href={`mailto:${email}`}>{email}</a>
                </dd>
              </div>
              {BOOKING_URL && (
                <div>
                  <dt className="label">Prefer to pick a time?</dt>
                  <dd>
                    <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">
                      Choose a slot in our calendar<span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <div className={styles.formCol}>
            <div className={styles.formCard}>
              <p className={cx("label", styles.formLabel)}>Your details</p>
              <LeadForm />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
