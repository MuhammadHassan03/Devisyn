import { cx } from "@/lib/cx";
import styles from "./WorkflowDiagram.module.css";

const inputs = [
  { kind: "Phone call", detail: "07•• ••• 412 · 19:42", active: true },
  { kind: "Web form", detail: "Quote request" },
  { kind: "Email", detail: "info@ inbox" },
];

const outputs = [
  { kind: "Calendar", detail: "Visit booked · Thu 08:00" },
  { kind: "CRM", detail: "Contact + job created" },
  { kind: "SMS", detail: "Confirmation sent" },
  { kind: "Your team", detail: "Summary to on-call engineer" },
];

const log = [
  ["19:42:03", "Call answered", "ring 2"],
  ["19:42:48", "Intent", "leak · urgent"],
  ["19:43:09", "Slot booked", "Thu 08:00"],
  ["19:43:10", "Records synced", "CRM · calendar"],
];

/** Bezier from a left-hand anchor at y% to the centre node, in a 0–100 viewBox stretched to the column. */
const curve = (y: number, reverse = false) =>
  reverse ? `M0 50 C 50 50, 50 ${y}, 100 ${y}` : `M0 ${y} C 50 ${y}, 50 50, 100 50`;
const anchors = (n: number) => Array.from({ length: n }, (_, i) => ((2 * i + 1) / (2 * n)) * 100);

/**
 * Hero visual: one enquiry flowing through an automated workflow.
 * Pure CSS animation; under reduced motion it renders in its finished state.
 */
export function WorkflowDiagram() {
  return (
    <figure className={styles.frame} aria-labelledby="workflow-caption">
      <div className={styles.chrome}>
        <span className={cx("label", styles.chromeTitle)}>
          <span className={styles.live} aria-hidden="true" />
          Workflow<span className={styles.chromeMore}> · New enquiry → booked job</span>
        </span>
        <span className={cx("label", styles.tag)}>Illustrative example</span>
      </div>

      <div className={styles.canvas}>
        <ol className={cx(styles.col, styles.inputs)} aria-label="Incoming channels">
          {inputs.map((n) => (
            <li key={n.kind} className={cx(styles.node, n.active && styles.nodeActive)}>
              <span className="label">{n.kind}</span>
              <span className={styles.detail}>{n.detail}</span>
            </li>
          ))}
        </ol>

        <svg className={styles.wires} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {anchors(inputs.length).map((y, i) => (
            <g key={y}>
              <path d={curve(y)} className={styles.wire} vectorEffect="non-scaling-stroke" />
              {i === 0 && <path d={curve(y)} pathLength={100} className={cx(styles.pulse, styles.pulseIn)} vectorEffect="non-scaling-stroke" />}
            </g>
          ))}
        </svg>

        <div className={styles.agentCol}>
          <div className={styles.agent}>
            <span className={cx("label", styles.agentLabel)}>
              <span className={styles.agentDot} aria-hidden="true" />
              Devisyn agent
            </span>
            <ul className={styles.agentSteps}>
              <li style={{ "--n": 0 } as React.CSSProperties}>Understand the request</li>
              <li style={{ "--n": 1 } as React.CSSProperties}>Qualify against your rules</li>
              <li style={{ "--n": 2 } as React.CSSProperties}>Decide and act</li>
            </ul>
          </div>
        </div>

        <svg className={styles.wires} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          {anchors(outputs.length).map((y) => (
            <g key={y}>
              <path d={curve(y, true)} className={styles.wire} vectorEffect="non-scaling-stroke" />
              <path d={curve(y, true)} pathLength={100} className={cx(styles.pulse, styles.pulseOut)} vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </svg>

        <ol className={cx(styles.col, styles.outputs)} aria-label="Actions taken">
          {outputs.map((n, i) => (
            <li key={n.kind} className={cx(styles.node, styles.out)} style={{ "--n": i } as React.CSSProperties}>
              <span className="label">{n.kind}</span>
              <span className={styles.detail}>
                <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true" className={styles.tick}>
                  <path d="M2 6.5 4.8 9 10 3" fill="none" stroke="currentColor" strokeWidth="1.6" />
                </svg>
                {n.detail}
              </span>
            </li>
          ))}
        </ol>
      </div>

      <ol className={styles.log} aria-label="Activity log">
        {log.map(([time, what, value], i) => (
          <li key={time} style={{ "--n": i } as React.CSSProperties}>
            <span className={styles.logTime}>{time}</span>
            <span>{what}</span>
            <span className={styles.logValue}>{value}</span>
          </li>
        ))}
      </ol>

      <figcaption id="workflow-caption" className="sr-only">
        Illustrative example: an after-hours phone call is answered by a Devisyn agent, which qualifies the request, books a visit in
        the calendar, updates the CRM, sends the customer an SMS confirmation and sends a summary to the on-call engineer.
      </figcaption>
    </figure>
  );
}
