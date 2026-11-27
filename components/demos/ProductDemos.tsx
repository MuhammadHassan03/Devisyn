"use client";

import { useCallback, useEffect, useRef, useState, type KeyboardEvent, type MutableRefObject } from "react";
import { demos, type Demo, type DocDemo, type FollowUpDemo, type VoiceDemo } from "@/content/demos";
import { cx } from "@/lib/cx";
import { useCallAudio } from "@/lib/useCallAudio";
import styles from "./ProductDemos.module.css";

const REDUCED = "(prefers-reduced-motion: reduce)";

/**
 * Elapsed ms since the current run started. Time does not advance while `holdRef` is true (the voice demo
 * holds the clock while a line is being spoken). Under reduced motion everything is shown at once.
 */
function useDemoClock(
  duration: number,
  runKey: string,
  active: boolean,
  holdRef: MutableRefObject<boolean>,
  jumpRef: MutableRefObject<number>,
) {
  const [elapsed, setElapsed] = useState(0);
  const [reduced, setReduced] = useState(false);
  const frame = useRef(0);

  useEffect(() => {
    const mql = window.matchMedia(REDUCED);
    const update = () => setReduced(mql.matches);
    update();
    mql.addEventListener("change", update);
    return () => mql.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    cancelAnimationFrame(frame.current);
    if (reduced) {
      setElapsed(duration);
      return;
    }
    if (!active) {
      setElapsed(0);
      return;
    }
    setElapsed(0);
    let ms = 0;
    let prev = performance.now();
    let lastRender = 0;
    const tick = (now: number) => {
      if (!holdRef.current) ms = Math.max(ms + now - prev, jumpRef.current);
      prev = now;
      if (ms >= duration) {
        setElapsed(duration);
        return;
      }
      if (now - lastRender > 50) {
        lastRender = now;
        setElapsed(ms);
      }
      frame.current = requestAnimationFrame(tick);
    };
    frame.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame.current);
  }, [duration, runKey, active, reduced, holdRef, jumpRef]);

  return { elapsed, reduced };
}

const shown = (at: number, elapsed: number) => elapsed >= at;

/** Props for an item that may not have appeared yet. Hidden items are also hidden from assistive tech. */
const stepProps = (at: number, elapsed: number) => ({
  "data-shown": shown(at, elapsed) || undefined,
  "aria-hidden": shown(at, elapsed) ? undefined : true,
});

export function ProductDemos() {
  const [index, setIndex] = useState(0);
  const [run, setRun] = useState(0);
  const [inView, setInView] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [sound, setSound] = useState(false);
  const holdRef = useRef(false);
  const jumpRef = useRef(0);
  const demo = demos[index];
  const runKey = `${demo.id}-${run}`;
  const { elapsed, reduced } = useDemoClock(demo.duration, runKey, inView, holdRef, jumpRef);
  const done = elapsed >= demo.duration;
  const { supported: audioSupported, speaking } = useCallAudio({
    enabled: sound,
    lines: demo.kind === "voice" ? demo.transcript : null,
    elapsed,
    runKey,
    holdRef,
    jumpRef,
  });

  // start playing the first time the demo scrolls into view
  useEffect(() => {
    const el = rootRef.current;
    if (!el || !("IntersectionObserver" in window)) {
      setInView(true);
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.35 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const select = useCallback((i: number, focus = false) => {
    setIndex(i);
    setRun((r) => r + 1);
    setInView(true);
    if (focus) tabRefs.current[i]?.focus();
  }, []);

  /** Turning sound on restarts the call from the first ring; the click also unlocks audio in the browser. */
  const toggleSound = () => {
    setSound((on) => !on);
    if (!sound) select(index);
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>) => {
    const last = demos.length - 1;
    const next = { ArrowDown: index + 1, ArrowRight: index + 1, ArrowUp: index - 1, ArrowLeft: index - 1, Home: 0, End: last }[e.key];
    if (next === undefined) return;
    e.preventDefault();
    select(next > last ? 0 : next < 0 ? last : next, true);
  };

  return (
    <div ref={rootRef} className={cx("grid", styles.root)}>
      <div className={styles.tabs} role="tablist" aria-label="Product demonstrations" aria-orientation="vertical">
        {demos.map((d, i) => (
          <button
            key={d.id}
            ref={(el) => {
              tabRefs.current[i] = el;
            }}
            id={`demo-tab-${d.id}`}
            role="tab"
            type="button"
            aria-selected={i === index}
            aria-controls={`demo-panel-${d.id}`}
            tabIndex={i === index ? 0 : -1}
            className={styles.tab}
            onClick={() => select(i)}
            onKeyDown={onKeyDown}
          >
            <span className={cx("label", styles.tabCat)}>
              {String(i + 1).padStart(2, "0")} · {d.category}
            </span>
            <span className={styles.tabName}>{d.tab}</span>
            <span className={styles.tabText}>{d.text}</span>
            {i === index && !reduced && (
              <span className={styles.tabProgress} aria-hidden="true">
                <span style={{ transform: `scaleX(${Math.min(1, elapsed / demo.duration)})` }} />
              </span>
            )}
          </button>
        ))}
      </div>

      <div
        className={styles.panel}
        role="tabpanel"
        id={`demo-panel-${demo.id}`}
        aria-labelledby={`demo-tab-${demo.id}`}
        tabIndex={0}
      >
        <div className={styles.chrome}>
          <div className={styles.chromeLeft}>
            <span className={styles.dots} aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className={cx("label", styles.badge)}>Simulated demonstration</span>
          </div>
          <div className={styles.chromeActions}>
            {demo.kind === "voice" && audioSupported && (
              <button type="button" className={cx(styles.replay, sound && styles.soundOn)} aria-pressed={sound} onClick={toggleSound}>
                <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none">
                  <path d="M2 6h3l4-3v10l-4-3H2z" stroke="currentColor" strokeWidth="1.4" strokeLinejoin="round" />
                  {sound ? (
                    <path d="M11.5 5.5a3.5 3.5 0 0 1 0 5M13.5 3.5a6.5 6.5 0 0 1 0 9" stroke="currentColor" strokeWidth="1.4" />
                  ) : (
                    <path d="M11 6l4 4M15 6l-4 4" stroke="currentColor" strokeWidth="1.4" />
                  )}
                </svg>
                {sound ? "Sound on" : "Play with sound"}
              </button>
            )}
            <button type="button" className={styles.replay} onClick={() => select(index)} disabled={!done && !reduced}>
            <svg width="14" height="14" viewBox="0 0 16 16" aria-hidden="true" fill="none">
              <path d="M2.5 8a5.5 5.5 0 1 0 1.7-4M2.5 2v3h3" stroke="currentColor" strokeWidth="1.5" />
            </svg>
            Replay
          </button>
          </div>
        </div>

        <div className={styles.screenHead}>
          <h3 className={styles.screenTitle}>{demo.title}</h3>
        </div>

        <div className={styles.screen}>
          {demo.kind === "voice" && <Voice demo={demo} elapsed={elapsed} speaking={sound ? speaking : null} ringing={sound && !done && elapsed < demo.transcript[0].at} />}
          {demo.kind === "document" && <Document demo={demo} elapsed={elapsed} />}
          {demo.kind === "followup" && <FollowUp demo={demo} elapsed={elapsed} />}
        </div>

        <p className={styles.footnote}>Example data. Names, numbers and documents are fictional.</p>
      </div>
    </div>
  );
}

function Voice({ demo, elapsed, speaking, ringing }: { demo: Demo & VoiceDemo; elapsed: number; speaking: "agent" | "caller" | null; ringing: boolean }) {
  const live = elapsed < demo.transcript[demo.transcript.length - 1].at + 1200 || speaking !== null;
  return (
    <div className={styles.split}>
      <div className={styles.pane}>
        <div className={styles.paneHead}>
          <span className="label">Call</span>
          <span className={cx("label", styles.status, live ? styles.statusLive : styles.statusDone)}>{ringing ? "Ringing…" : live ? (speaking ? `${speaking === "agent" ? "Assistant" : "Caller"} speaking` : "In progress") : "Ended · 1m 52s"}</span>
        </div>
        <div className={styles.callerRow}>
          <span className={styles.avatar} aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M5.5 2.5 4 2 2.5 3.5c0 5.5 4.5 10 10 10L14 12l-.5-1.5L11 9.5l-1.5 1.5c-1.5-.5-3-2-3.5-3.5L7.5 6 6.5 3.5Z" stroke="currentColor" strokeWidth="1.2" />
            </svg>
          </span>
          <div>
            <p className={styles.callerName}>{demo.meta.caller}</p>
            <p className={styles.callerMeta}>
              {demo.meta.time} · {demo.meta.line}
            </p>
          </div>
          <span className={cx(styles.wave, live && styles.waveLive)} aria-hidden="true">
            {Array.from({ length: 12 }, (_, i) => (
              <i key={i} style={{ "--i": i } as React.CSSProperties} />
            ))}
          </span>
        </div>
        <ol className={styles.transcript} aria-label="Call transcript">
          {demo.transcript.map((line) => (
            <li key={line.at} className={cx(styles.line, styles[line.who])} {...stepProps(line.at, elapsed)}>
              <span className="label">{line.who === "agent" ? "Assistant" : "Caller"}</span>
              <p>{line.text}</p>
            </li>
          ))}
        </ol>
      </div>

      <div className={cx(styles.pane, styles.paneAlt)}>
        <div className={styles.paneHead}>
          <span className="label">Job card · auto-filled</span>
        </div>
        <dl className={styles.fields}>
          {demo.fields.map((f) => (
            <div key={f.label} className={styles.field} {...stepProps(f.at, elapsed)}>
              <dt>{f.label}</dt>
              <dd className={cx(f.tone === "urgent" && styles.urgent)}>{shown(f.at, elapsed) ? f.value : "—"}</dd>
            </div>
          ))}
        </dl>
        <ActionList items={demo.actions} elapsed={elapsed} />
      </div>
    </div>
  );
}

function Document({ demo, elapsed }: { demo: Demo & DocDemo; elapsed: number }) {
  const { doc } = demo;
  const scanning = elapsed < demo.fields[demo.fields.length - 1].at + 400;
  return (
    <div className={styles.split}>
      <div className={cx(styles.pane, styles.docPane)}>
        <div className={styles.paneHead}>
          <span className="label">inbox › accounts@ · invoice.pdf</span>
        </div>
        <div className={styles.doc} aria-label={`Invoice ${doc.number} from ${doc.supplier}`} role="img">
          {scanning && <span className={styles.scan} aria-hidden="true" />}
          <div className={styles.docTop}>
            <p className={styles.docSupplier}>{doc.supplier}</p>
            <p className={styles.docTitle}>Invoice</p>
          </div>
          <div className={styles.docMeta}>
            <span>No. {doc.number}</span>
            <span>{doc.date}</span>
          </div>
          <table className={styles.docTable}>
            <thead>
              <tr>
                <th>Item</th>
                <th>Qty</th>
                <th>Amount</th>
              </tr>
            </thead>
            <tbody>
              {doc.lines.map((l) => (
                <tr key={l.item}>
                  <td>{l.item}</td>
                  <td>{l.qty}</td>
                  <td>{l.amount}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className={styles.docTotals}>
            <span>Subtotal</span>
            <span>{doc.subtotal}</span>
            <span>VAT 20%</span>
            <span>{doc.vat}</span>
            <strong>Total</strong>
            <strong>{doc.total}</strong>
          </div>
        </div>
      </div>

      <div className={cx(styles.pane, styles.paneAlt)}>
        <div className={styles.paneHead}>
          <span className="label">Extracted fields</span>
          <span className="label">Confidence</span>
        </div>
        <dl className={styles.fields}>
          {demo.fields.map((f) => (
            <div key={f.label} className={cx(styles.field, styles.fieldConf)} {...stepProps(f.at, elapsed)}>
              <dt>{f.label}</dt>
              <dd className={cx(f.confidence < 80 && styles.low)}>{shown(f.at, elapsed) ? f.value : "—"}</dd>
              <span className={cx(styles.conf, f.confidence < 80 && styles.confLow)}>
                <span className={styles.bar} aria-hidden="true">
                  <span style={{ width: shown(f.at, elapsed) ? `${f.confidence}%` : 0 }} />
                </span>
                {f.confidence}%
              </span>
            </div>
          ))}
        </dl>
        <ActionList items={demo.actions} elapsed={elapsed} />
      </div>
    </div>
  );
}

function FollowUp({ demo, elapsed }: { demo: Demo & FollowUpDemo; elapsed: number }) {
  const stage = demo.events.reduce((s, e) => (e.stage !== undefined && shown(e.at, elapsed) ? e.stage : s), 0);
  return (
    <div className={cx(styles.pane, styles.single)}>
      <div className={styles.deal}>
        <div>
          <p className="label">Deal</p>
          <p className={styles.dealName}>
            {demo.deal.job} · {demo.deal.customer}
          </p>
        </div>
        <p className={styles.dealValue}>{demo.deal.value}</p>
      </div>
      <ol className={styles.stages} aria-label="Pipeline stage">
        {demo.stages.map((s, i) => (
          <li key={s} className={cx(i < stage && styles.stagePast, i === stage && styles.stageNow)} aria-current={i === stage ? "step" : undefined}>
            {s}
          </li>
        ))}
      </ol>
      <ol className={styles.timeline}>
        {demo.events.map((e) => (
          <li key={e.at} className={cx(styles.event, styles[`actor${e.actor.replace(/\s/g, "")}`])} {...stepProps(e.at, elapsed)}>
            <span className={cx("label", styles.day)}>{e.day}</span>
            <span className={cx("label", styles.actor)}>{e.actor}</span>
            <p>{e.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}

function ActionList({ items, elapsed }: { items: { at: number; text: string; tone?: "review" }[]; elapsed: number }) {
  return (
    <ul className={styles.actions} aria-label="Actions taken">
      {items.map((a) => (
        <li key={a.at} className={cx(a.tone === "review" && styles.review)} {...stepProps(a.at, elapsed)}>
          <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true" fill="none">
            {a.tone === "review" ? (
              <path d="M7 3.5v4M7 9.8v.7" stroke="currentColor" strokeWidth="1.6" />
            ) : (
              <path d="M2.5 7.5 5.5 10.5 11.5 4" stroke="currentColor" strokeWidth="1.6" />
            )}
          </svg>
          {a.text}
        </li>
      ))}
    </ul>
  );
}
