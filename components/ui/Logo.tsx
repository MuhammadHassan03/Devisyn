interface Props {
  /** "ink" for light backgrounds, "paper" for dark ones */
  tone?: "ink" | "paper";
  className?: string;
}

/** Devisyn mark (the "d" monogram) plus wordmark. */
export function Logo({ tone = "ink", className }: Props) {
  const box = tone === "ink" ? "var(--ink)" : "var(--on-ink)";
  const fg = tone === "ink" ? "var(--on-ink)" : "var(--ink)";
  return (
    <span className={className} style={{ display: "inline-flex", alignItems: "center", gap: 10 }}>
      <svg width="26" height="26" viewBox="0 0 64 64" aria-hidden="true">
        <rect width="64" height="64" rx="12" fill={box} />
        <circle cx="27" cy="37" r="12.5" fill="none" stroke={fg} strokeWidth="7.5" />
        <rect x="36.5" y="11" width="7.5" height="39" rx="3.75" fill={fg} />
        <circle cx="27" cy="37" r="4.5" fill="var(--lime)" />
      </svg>
      <span style={{ fontWeight: 600, fontSize: 19, letterSpacing: "-0.03em" }}>devisyn</span>
    </span>
  );
}
