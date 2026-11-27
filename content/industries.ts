import type { SolutionCategory } from "./solutions";

export type Actor = "Customer" | "System" | "Your team";

export interface Industry {
  slug: string;
  index: string;
  name: string;
  short: string;
  sectors: string[];
  headline: string;
  intro: string;
  metaDescription: string;
  pains: { title: string; text: string }[];
  automations: { category: SolutionCategory["id"]; title: string; text: string }[];
  workflow: { title: string; steps: { actor: Actor; text: string }[] };
  faq: { q: string; a: string }[];
}

export const industries: Industry[] = [
  {
    slug: "home-services",
    index: "01",
    name: "Home Services",
    short: "Answer every job enquiry, even from the loft.",
    sectors: ["Plumbing", "HVAC", "Roofing", "Electrical", "Cleaning"],
    headline: "Win the job while you're still on the last one.",
    intro:
      "Trades businesses lose work to whoever answers first. When you're on a roof or under a sink, the phone goes to voicemail and the customer rings the next name on the list. We build systems that answer, qualify, book and follow up while you work.",
    metaDescription:
      "AI call answering, job booking and quote follow-up for plumbers, HVAC engineers, roofers, electricians and cleaning companies in the UK.",
    pains: [
      { title: "Calls missed on the job", text: "The phone rings at the worst moment, and most callers won't leave a voicemail." },
      { title: "Quotes nobody chases", text: "Estimates go out and, without a follow-up, quietly go cold." },
      { title: "Evenings spent on admin", text: "Job sheets, invoices and certificates get done after a full day's work." },
      { title: "Urgent jobs mixed with routine ones", text: "A burst pipe and a dripping tap arrive in the same voicemail box." },
    ],
    automations: [
      { category: "customer-operations", title: "Voice receptionist for job enquiries", text: "Answers, collects the address, postcode and problem, and books a visit or flags an emergency." },
      { category: "customer-operations", title: "Booking and reminders", text: "Offers real slots from your diary and sends reminders the day before." },
      { category: "sales-growth", title: "Quote follow-up sequence", text: "A polite nudge after two days, a second after a week, and the deal updated when they reply." },
      { category: "internal-operations", title: "Job sheet to invoice", text: "Completed job notes become a draft invoice in your accounting software." },
      { category: "sales-growth", title: "Service reminders", text: "Annual boiler services and gutter cleans prompted automatically, with booking links." },
    ],
    workflow: {
      title: "An after-hours call about a leak",
      steps: [
        { actor: "Customer", text: "Calls at 19:40 about water coming through the ceiling." },
        { actor: "System", text: "Answers, asks safety questions, and captures name, postcode and the problem." },
        { actor: "System", text: "Recognises an emergency and texts the on-call engineer a summary." },
        { actor: "Your team", text: "Engineer confirms with one tap. The customer gets an arrival window by SMS." },
        { actor: "System", text: "After the job, logs it in the CRM and drafts the invoice." },
      ],
    },
    faq: [
      { q: "Can it tell an emergency from a routine job?", a: "Yes. You define what counts as urgent, such as active leaks, no heating for vulnerable customers or electrical hazards, and how urgent jobs reach you." },
      { q: "Will it give prices over the phone?", a: "Only what you approve. Many trades prefer it to give call-out fees and book a visit rather than quote for the job itself." },
    ],
  },
  {
    slug: "property",
    index: "02",
    name: "Property",
    short: "Faster replies to applicants, landlords and tenants.",
    sectors: ["Estate agencies", "Letting agencies", "Property management"],
    headline: "Reply to every enquiry before the next agent does.",
    intro:
      "Portal enquiries, viewing requests, maintenance reports and landlord updates arrive all day, every day. We build systems that respond instantly, qualify applicants, book viewings and keep tenants and landlords informed, so your negotiators can focus on valuations and deals.",
    metaDescription:
      "AI enquiry handling, viewing booking, applicant qualification and maintenance triage for UK estate agents, letting agents and property managers.",
    pains: [
      { title: "Portal leads waiting hours", text: "Applicants enquire with several agents at once and go with the first to reply." },
      { title: "Viewing diary ping-pong", text: "Finding a time that suits the applicant, the vendor and the negotiator takes a dozen messages." },
      { title: "Maintenance reports by every channel", text: "Tenants report issues by phone, email and text, often with half the details missing." },
      { title: "Compliance dates in spreadsheets", text: "Gas safety, EICRs and tenancy renewals depend on someone remembering to check." },
    ],
    automations: [
      { category: "customer-operations", title: "Instant portal enquiry response", text: "Every enquiry gets a personal reply within minutes, with viewing times attached." },
      { category: "customer-operations", title: "Applicant qualification", text: "Asks about budget, move date, chain position or referencing before a viewing is booked." },
      { category: "customer-operations", title: "Maintenance triage", text: "Collects photos and details, categorises urgency and raises a job with the right contractor." },
      { category: "internal-operations", title: "Compliance tracking", text: "Certificate expiry dates extracted from documents, with reminders sent in good time." },
      { category: "sales-growth", title: "Valuation lead nurture", text: "Past applicants and local homeowners kept warm with relevant, personal updates." },
    ],
    workflow: {
      title: "A Sunday evening portal enquiry",
      steps: [
        { actor: "Customer", text: "Enquires about a two-bed flat through a property portal." },
        { actor: "System", text: "Replies within minutes and asks three qualifying questions." },
        { actor: "Customer", text: "Answers: ready to move in six weeks, references available." },
        { actor: "System", text: "Offers viewing slots that suit the negotiator's diary and books one." },
        { actor: "Your team", text: "Arrives Monday to a qualified, booked viewing in the CRM." },
      ],
    },
    faq: [
      { q: "Does it work with property CRMs?", a: "We connect to most systems that offer an API or email integration. We'll confirm what's possible with yours during the assessment." },
      { q: "Can it handle maintenance out of hours?", a: "Yes. It collects details and photos, follows your rules for emergencies, and escalates to whoever is on call." },
    ],
  },
  {
    slug: "professional-services",
    index: "03",
    name: "Professional Services",
    short: "Less admin between you and billable work.",
    sectors: ["Recruitment", "Accounting", "Consulting"],
    headline: "Give your experts their hours back.",
    intro:
      "Recruiters, accountants and consultants are paid for judgement, yet a large part of the week goes on chasing documents, re-typing data and scheduling. We build systems that take the repetitive work off fee-earners without compromising accuracy or client experience.",
    metaDescription:
      "Document processing, client onboarding, candidate screening and CRM automation for UK recruitment agencies, accountancy practices and consultancies.",
    pains: [
      { title: "Chasing clients for documents", text: "Records, receipts and signatures arrive late, incomplete and by every channel." },
      { title: "Re-typing CVs and paperwork", text: "Information is copied from PDFs into systems by hand, one field at a time." },
      { title: "Scheduling across calendars", text: "Interviews and client meetings take more messages to arrange than to hold." },
      { title: "Onboarding that varies by person", text: "Each new client or candidate gets a slightly different process and paperwork." },
    ],
    automations: [
      { category: "internal-operations", title: "Document collection and extraction", text: "Requests documents, reads them when they arrive, and files the data in your systems." },
      { category: "customer-operations", title: "Candidate and client intake", text: "Structured questions, screening against criteria and a clean record before anyone picks up the phone." },
      { category: "customer-operations", title: "Interview and meeting scheduling", text: "Coordinates times across calendars and sends confirmations and reminders." },
      { category: "internal-operations", title: "Client onboarding workflows", text: "Engagement letters, ID checks and welcome packs sent and tracked in the right order." },
      { category: "sales-growth", title: "Pipeline and billing reporting", text: "Weekly summaries of placements, fees or WIP without building a spreadsheet." },
    ],
    workflow: {
      title: "Year-end records from a new client",
      steps: [
        { actor: "System", text: "Sends the client a checklist and secure upload link." },
        { actor: "Customer", text: "Uploads bank statements and receipts over a few days." },
        { actor: "System", text: "Reads each document, extracts dates and amounts, and flags anything unclear." },
        { actor: "System", text: "Chases only the items still missing, politely and on schedule." },
        { actor: "Your team", text: "Reviews a complete, structured set and starts the work." },
      ],
    },
    faq: [
      { q: "Is document extraction accurate enough for finance work?", a: "Extraction is checked against rules, and anything below a confidence threshold is flagged for review. Your team stays the final check on anything that matters." },
      { q: "Can screening be made fair and consistent?", a: "Criteria are agreed with you in writing, applied the same way every time, and every decision is logged so it can be reviewed." },
    ],
  },
  {
    slug: "local-services",
    index: "04",
    name: "Local Services",
    short: "A full diary without a full-time receptionist.",
    sectors: ["Auto repair", "Salons", "Clinics and studios", "Appointment-based businesses"],
    headline: "Keep the diary full while your hands are busy.",
    intro:
      "Garages, salons and appointment-based businesses run on bookings, but the people who could take them are usually with a customer. We build systems that answer, book, remind and rebook, so the diary fills itself and no-shows become rare.",
    metaDescription:
      "AI booking, call answering, reminders and customer reactivation for UK garages, salons and appointment-based businesses.",
    pains: [
      { title: "Phones ringing mid-appointment", text: "Stopping work to answer means a worse experience for the customer in front of you." },
      { title: "No-shows and late cancellations", text: "An empty slot is revenue you can't get back." },
      { title: "Customers who drift away", text: "Regulars stop booking and nobody notices until months later." },
      { title: "Reviews never requested", text: "Happy customers would leave a review if someone asked at the right moment." },
    ],
    automations: [
      { category: "customer-operations", title: "Call answering and booking", text: "Answers questions about services and prices, and books straight into your diary." },
      { category: "customer-operations", title: "Reminders and rescheduling", text: "Confirmations, reminders and easy rescheduling cut no-shows." },
      { category: "sales-growth", title: "MOT and service reminders", text: "Customers prompted when their MOT, service or next appointment is due." },
      { category: "sales-growth", title: "Lapsed customer reactivation", text: "A personal message to regulars who haven't booked in a while." },
      { category: "sales-growth", title: "Review requests", text: "A short message after each visit with a direct link to your review page." },
    ],
    workflow: {
      title: "A cancellation that becomes a booking",
      steps: [
        { actor: "Customer", text: "Replies to a reminder: can't make tomorrow at 10:00." },
        { actor: "System", text: "Offers two alternative times and moves the booking." },
        { actor: "System", text: "Messages customers on the waiting list about the freed slot." },
        { actor: "Customer", text: "A waiting-list customer takes the 10:00 slot." },
        { actor: "Your team", text: "Sees an updated, full diary. No calls made." },
      ],
    },
    faq: [
      { q: "Does it work with my booking software?", a: "Most booking systems can be connected. If yours can't, we can work alongside it with calendar sync. We'll check during the assessment." },
      { q: "Will customers know they're talking to an AI?", a: "Yes. We disclose that the assistant is automated, and customers can always ask to speak to a person." },
    ],
  },
];

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);
