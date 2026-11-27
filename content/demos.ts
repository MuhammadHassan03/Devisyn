/**
 * Scripted, simulated demonstrations. Every name, number and document here is example data.
 * `at` is the time in ms after the demo starts when the item appears.
 */

export interface VoiceDemo {
  kind: "voice";
  meta: { caller: string; time: string; line: string };
  transcript: { at: number; who: "agent" | "caller"; text: string }[];
  fields: { at: number; label: string; value: string; tone?: "urgent" }[];
  actions: { at: number; text: string }[];
}

export interface DocDemo {
  kind: "document";
  doc: {
    supplier: string;
    number: string;
    date: string;
    lines: { item: string; qty: string; amount: string }[];
    subtotal: string;
    vat: string;
    total: string;
  };
  fields: { at: number; label: string; value: string; confidence: number }[];
  actions: { at: number; text: string; tone?: "review" }[];
}

export interface FollowUpDemo {
  kind: "followup";
  deal: { customer: string; job: string; value: string };
  stages: string[];
  events: { at: number; day: string; actor: "System" | "Customer" | "You"; text: string; stage?: number }[];
}

export type Demo = (VoiceDemo | DocDemo | FollowUpDemo) & {
  id: string;
  tab: string;
  category: string;
  title: string;
  text: string;
  duration: number;
};

export const demos: Demo[] = [
  {
    id: "voice",
    kind: "voice",
    tab: "Voice receptionist",
    category: "Customer Operations",
    title: "An after-hours call, answered and booked.",
    text: "A homeowner calls a plumbing firm at 19:42. The assistant answers, recognises an emergency, books the first slot and briefs the on-call engineer.",
    duration: 9800,
    meta: { caller: "Mobile caller", time: "Tue 19:42", line: "Main line · forwarded after 3 rings" },
    transcript: [
      { at: 300, who: "agent", text: "Good evening, Northside Plumbing. I'm the automated assistant. How can I help?" },
      { at: 1700, who: "caller", text: "Hi, there's water coming through my kitchen ceiling." },
      { at: 3100, who: "agent", text: "I'm sorry to hear that. Can you turn off the water at the stopcock for now? What's your postcode?" },
      { at: 4800, who: "caller", text: "Done. It's M14 5RD. Sarah Ahmed." },
      { at: 6200, who: "agent", text: "Thanks, Sarah. I've booked an engineer tomorrow between 8 and 10am and texted you the details." },
    ],
    fields: [
      { at: 2200, label: "Issue", value: "Leak through kitchen ceiling" },
      { at: 3400, label: "Urgency", value: "Emergency", tone: "urgent" },
      { at: 5200, label: "Customer", value: "Sarah Ahmed" },
      { at: 5400, label: "Postcode", value: "M14 5RD" },
      { at: 6800, label: "Booked", value: "Wed 08:00–10:00" },
    ],
    actions: [
      { at: 7400, text: "SMS confirmation sent to customer" },
      { at: 8000, text: "Summary sent to on-call engineer" },
      { at: 8600, text: "Job created in CRM" },
    ],
  },
  {
    id: "documents",
    kind: "document",
    tab: "Document processing",
    category: "Internal Operations",
    title: "A supplier invoice, read and filed.",
    text: "An invoice arrives by email. The system extracts every field, checks it against the purchase order, and only asks a person about what it isn't sure of.",
    duration: 8600,
    doc: {
      supplier: "Harbour Building Supplies Ltd",
      number: "INV-20931",
      date: "14 Nov 2026",
      lines: [
        { item: "22mm copper pipe, 3m", qty: "12", amount: "£186.00" },
        { item: "Compression fittings, assorted", qty: "40", amount: "£92.40" },
        { item: "Combi boiler, 30kW", qty: "1", amount: "£792.10" },
      ],
      subtotal: "£1,070.50",
      vat: "£214.10",
      total: "£1,284.60",
    },
    fields: [
      { at: 700, label: "Supplier", value: "Harbour Building Supplies", confidence: 99 },
      { at: 1300, label: "Invoice no.", value: "INV-20931", confidence: 99 },
      { at: 1900, label: "Invoice date", value: "14/11/2026", confidence: 98 },
      { at: 2500, label: "Net", value: "£1,070.50", confidence: 97 },
      { at: 3100, label: "VAT (20%)", value: "£214.10", confidence: 97 },
      { at: 3700, label: "Total", value: "£1,284.60", confidence: 99 },
      { at: 4300, label: "PO reference", value: "Not found", confidence: 41 },
    ],
    actions: [
      { at: 5200, text: "Totals verified: net + VAT = total" },
      { at: 6000, text: "Matched to open job #4471 by line items" },
      { at: 6800, text: "PO reference missing: sent to Accounts for a 1-click check", tone: "review" },
      { at: 7600, text: "Draft bill created in accounting software" },
    ],
  },
  {
    id: "followup",
    kind: "followup",
    tab: "Quote follow-up",
    category: "Sales & Growth",
    title: "A quote that would have gone cold, won back.",
    text: "A roofing quote is sent and the customer goes quiet. The system follows up on schedule, spots a buying signal, and hands a ready-to-send reply to the owner.",
    duration: 9000,
    deal: { customer: "J. Whitfield", job: "Flat roof replacement", value: "£3,450" },
    stages: ["Quoted", "Following up", "Negotiating", "Won"],
    events: [
      { at: 300, day: "Day 0", actor: "System", text: "Quote sent with photos and a breakdown of the work.", stage: 0 },
      { at: 1700, day: "Day 2", actor: "System", text: "Follow-up: \"Hi James, any questions about the quote? Happy to walk you through it.\"", stage: 1 },
      { at: 3300, day: "Day 6", actor: "System", text: "Second follow-up with next month's availability." },
      { at: 4800, day: "Day 6", actor: "Customer", text: "\"Looks good. Could the work be split across two months?\"", stage: 2 },
      { at: 6200, day: "Day 6", actor: "System", text: "Buying signal detected. Owner alerted with a suggested reply offering staged payment." },
      { at: 7600, day: "Day 7", actor: "You", text: "Approved the reply in one tap. Deposit invoice sent.", stage: 3 },
    ],
  },
];
