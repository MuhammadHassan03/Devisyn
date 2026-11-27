import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/layout/CtaBand";
import { PageIntro } from "@/components/layout/PageIntro";
import { IndustryList } from "@/components/shared/IndustryList";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbJsonLd } from "@/lib/jsonld";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "Industries: automation for home services, property, professional and local services",
  description:
    "Devisyn builds AI automation for UK trades, estate and letting agents, recruiters, accountants, consultancies, garages, salons and appointment-based businesses.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Home", path: "/" }, { name: "Industries", path: "/industries" }])} />
      <PageIntro
        label="Industries"
        title={
          <>
            Different trades. <em>The same lost hours.</em>
          </>
        }
        intro="A plumber, a letting agent and an accountant lose time in different places, but in similar ways: missed enquiries, re-typed data and follow-ups that never happen. We configure the same proven systems around the specifics of your sector."
      />
      <section className={styles.list} aria-label="Industries we serve">
        <div className="container">
          <IndustryList detailed headingLevel={2} />
          <p className={styles.note}>
            Don&apos;t see your sector? Most of what we build applies to any business that handles enquiries, bookings or paperwork.{" "}
            <Link href="/contact">Tell us how your business works</Link> and we&apos;ll say honestly whether we can help.
          </p>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
