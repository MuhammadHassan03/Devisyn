import { ImageResponse } from "next/og";
import { site } from "@/content/site";

export const alt = `${site.name}: ${site.tagline}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const steps = ["Enquiry", "Agent", "Booked", "CRM", "Follow-up"];

/** Social card, generated at build time from the brand tokens. */
export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#f3f0e8", color: "#151513" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div style={{ width: 48, height: 48, borderRadius: 10, background: "#151513", display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div style={{ width: 14, height: 14, borderRadius: 7, background: "#cff25c" }} />
          </div>
          <div style={{ fontSize: 36, fontWeight: 600, letterSpacing: -1 }}>devisyn</div>
          <div style={{ marginLeft: "auto", fontSize: 20, letterSpacing: 3, color: "#6a665c" }}>AI AUTOMATION STUDIO · UK</div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", fontSize: 84, lineHeight: 1.02, letterSpacing: -3, fontWeight: 500 }}>
          <div>Less manual work.</div>
          <div style={{ color: "#3a3934" }}>More business moving forward.</div>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 0, borderTop: "2px solid #151513", paddingTop: 28 }}>
          {steps.map((s, i) => (
            <div key={s} style={{ display: "flex", alignItems: "center" }}>
              <div
                style={{
                  display: "flex",
                  padding: "10px 18px",
                  fontSize: 22,
                  borderRadius: 6,
                  border: "2px solid #151513",
                  background: i === 1 ? "#151513" : "#fbfaf6",
                  color: i === 1 ? "#cff25c" : "#151513",
                }}
              >
                {s}
              </div>
              {i < steps.length - 1 && <div style={{ width: 48, height: 2, background: "#151513" }} />}
            </div>
          ))}
        </div>
      </div>
    ),
    size,
  );
}
