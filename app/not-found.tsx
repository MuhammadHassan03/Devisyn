import type { Metadata } from "next";
import { CTA } from "@/content/site";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container" style={{ paddingBlock: "clamp(80px, 12vw, 180px)", display: "grid", gap: 32 }}>
      <p className="label muted">Error 404</p>
      <h1 className="display" style={{ fontSize: "var(--fs-h1)", maxWidth: "14ch" }}>
        This page <em>isn&apos;t part of the workflow.</em>
      </h1>
      <p className="lede">The link may be out of date, or the page may have moved.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 12 }}>
        <Button href="/" size="lg" arrow>
          Back to the homepage
        </Button>
        <Button href={CTA.secondary.href} size="lg" variant="secondary">
          {CTA.secondary.label}
        </Button>
      </div>
    </section>
  );
}
