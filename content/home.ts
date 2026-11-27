/** Homepage-only copy. Shared content lives in site.ts, solutions.ts, industries.ts and process.ts. */
export const home = {
  problems: {
    label: "The problem",
    title: "Growing businesses don't run out of work. They run out of hours.",
    intro:
      "The same tasks repeat every day, in every business we speak to. None of them is hard. Together they quietly cap how much you can grow.",
    items: [
      { problem: "Calls go unanswered while the team is busy", fix: "Answered, qualified and booked automatically" },
      { problem: "Enquiries wait hours for a first reply", fix: "A useful reply within minutes, any time of day" },
      { problem: "Data is re-typed from emails and PDFs", fix: "Extracted, checked and filed into your systems" },
      { problem: "Quotes and leads are never followed up", fix: "Polite, persistent follow-up until there's an answer" },
      { problem: "Reports are rebuilt by hand every week", fix: "Generated automatically, in plain English" },
    ],
  },
  systems: {
    label: "What we build",
    title: (
      "Three systems. One goal: fewer manual hours."
    ),
    intro: "Every engagement is built from the same proven parts, combined around how your business actually works.",
  },
  demos: {
    label: "See it work",
    title: "Working demonstrations, not promises.",
    intro:
      "These are the interfaces behind the systems we build. Each one is a simulation with example data, so you can see exactly how a request is handled.",
  },
  industries: {
    label: "Industries",
    title: "Built around how your sector actually works.",
    intro: "The same building blocks, configured for the workflows, language and rules of your industry.",
  },
  process: {
    label: "How we work",
    title: "A clear path from first call to a working system.",
    intro: "No long discovery projects, no surprise invoices. You see the plan, the price and the result at every stage.",
  },
};
