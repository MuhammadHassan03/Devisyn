"use client";

import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";
import { site } from "@/content/site";
import { Button } from "@/components/ui/Button";
import { LEAD_FIELDS, validateLead, type LeadErrors, type LeadField } from "@/lib/leadSchema";
import styles from "./LeadForm.module.css";

type Status = "idle" | "sending" | "sent" | "error" | "rate_limited";

const UTM_KEYS = ["utm_source", "utm_medium", "utm_campaign"] as const;
const UTM_STORAGE = "devisyn:utm";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
  }
}

/** UTM tags from the landing URL, remembered for the visit in case the visitor navigates around first. */
function readUtm(): Record<string, string> {
  const fromUrl: Record<string, string> = {};
  const params = new URLSearchParams(window.location.search);
  for (const key of UTM_KEYS) {
    const value = params.get(key);
    if (value) fromUrl[key] = value;
  }
  try {
    if (Object.keys(fromUrl).length) sessionStorage.setItem(UTM_STORAGE, JSON.stringify(fromUrl));
    return Object.keys(fromUrl).length ? fromUrl : JSON.parse(sessionStorage.getItem(UTM_STORAGE) ?? "{}");
  } catch {
    return fromUrl;
  }
}

/** Workflow Assessment request form. Validation is shared with /api/lead, which is the real check. */
export function LeadForm() {
  const { form, email } = site.contact;
  const [status, setStatus] = useState<Status>("idle");
  const [errors, setErrors] = useState<LeadErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    readUtm();
  }, []);

  useEffect(() => {
    if (status === "sent") successRef.current?.focus();
  }, [status]);

  const messageFor = (field: LeadField) => {
    const error = errors[field];
    if (!error) return "";
    if (error === "invalid") {
      return field === "email" ? form.fieldErrors.invalidEmail : field === "phone" ? form.fieldErrors.invalidPhone : form.fieldErrors.invalid;
    }
    return form.fieldErrors[error];
  };

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.currentTarget)) as Record<string, string>;

    const checked = validateLead(data, form.businessTypes);
    setErrors(checked.errors);
    if (!checked.ok) {
      const first = LEAD_FIELDS.find((field) => checked.errors[field]);
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const utm = readUtm();
    setStatus("sending");
    try {
      const response = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          page: window.location.href,
          referrer: document.referrer,
          utmSource: utm.utm_source ?? "",
          utmMedium: utm.utm_medium ?? "",
          utmCampaign: utm.utm_campaign ?? "",
        }),
      });
      if (response.ok) {
        setStatus("sent");
        window.gtag?.("event", "generate_lead", {
          business_type: checked.values.type,
          utm_source: utm.utm_source,
          utm_medium: utm.utm_medium,
          utm_campaign: utm.utm_campaign,
        });
        return;
      }
      if (response.status === 422) {
        const body = (await response.json()) as { errors?: LeadErrors };
        setErrors(body.errors ?? {});
        setStatus("idle");
        return;
      }
      setStatus(response.status === 429 ? "rate_limited" : "error");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <div ref={successRef} className={styles.success} role="status" tabIndex={-1}>
        <svg width="40" height="40" viewBox="0 0 40 40" aria-hidden="true">
          <circle cx="20" cy="20" r="19.5" fill="var(--lime)" stroke="var(--ink)" />
          <path d="M12.5 20.5 17.5 25.5 28 15" fill="none" stroke="var(--ink)" strokeWidth="2" />
        </svg>
        <p className={styles.successTitle}>{form.successTitle}</p>
        <p className={styles.successText}>{form.successText}</p>
      </div>
    );
  }

  const field = (name: LeadField, label: string, control: ReactNode, wide = false) => (
    <div className={wide ? `${styles.field} ${styles.wide}` : styles.field}>
      <label htmlFor={`lead-${name}`}>{label}</label>
      {control}
      {errors[name] && (
        <p id={`lead-${name}-error`} className={styles.fieldError}>
          {messageFor(name)}
        </p>
      )}
    </div>
  );
  const a11y = (name: LeadField) => ({
    id: `lead-${name}`,
    name,
    "aria-invalid": errors[name] ? true : undefined,
    "aria-describedby": errors[name] ? `lead-${name}-error` : undefined,
  });

  return (
    <form ref={formRef} className={styles.form} onSubmit={onSubmit} noValidate aria-label="Book a Workflow Assessment">
      {field("name", form.fields.name, <input {...a11y("name")} required autoComplete="name" maxLength={120} />)}
      {field("business", form.fields.business, <input {...a11y("business")} required autoComplete="organization" maxLength={160} />)}
      {field("email", form.fields.email, <input {...a11y("email")} type="email" required autoComplete="email" maxLength={200} />)}
      {field("phone", form.fields.phone, <input {...a11y("phone")} type="tel" autoComplete="tel" maxLength={40} />)}
      {field(
        "type",
        form.fields.type,
        <select {...a11y("type")} required defaultValue="">
          <option value="" disabled>
            Select your industry
          </option>
          {form.businessTypes.map((type) => (
            <option key={type}>{type}</option>
          ))}
        </select>,
        true,
      )}
      {field(
        "message",
        form.fields.message,
        <textarea {...a11y("message")} rows={5} maxLength={2000} placeholder={form.messagePlaceholder} />,
        true,
      )}

      {/* honeypot: hidden from people, bots fill it in */}
      <div className={styles.trap} aria-hidden="true">
        <label>
          Leave this empty
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className={styles.submitRow}>
        <Button type="submit" size="lg" arrow disabled={status === "sending"} aria-busy={status === "sending"}>
          {status === "sending" ? form.sending : form.submit}
        </Button>
        <p className={styles.note}>{form.note}</p>
      </div>

      {(status === "error" || status === "rate_limited") && (
        <p className={styles.error} role="alert">
          {status === "rate_limited" ? form.rateLimited : `${form.error} ${form.errorFallback}`} <a href={`mailto:${email}`}>{email}</a>.
        </p>
      )}
    </form>
  );
}
