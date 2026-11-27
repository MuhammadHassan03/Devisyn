export interface Capability {
  id: string;
  name: string;
  /** one sentence, what it does */
  summary: string;
  /** what the system actually does, step by step */
  does: string[];
  /** the manual work it takes off your team */
  replaces: string;
}

export interface SolutionCategory {
  id: "customer-operations" | "internal-operations" | "sales-growth";
  index: string;
  name: string;
  short: string;
  outcome: string;
  intro: string;
  capabilities: Capability[];
}

export const solutions: SolutionCategory[] = [
  {
    id: "customer-operations",
    index: "A",
    name: "Customer Operations",
    short: "Every enquiry answered, qualified and booked.",
    outcome: "Customers get a fast, consistent answer at any hour, and your team only steps in where a person adds value.",
    intro:
      "The first conversation with a customer decides whether you win the work. These systems make sure it always happens quickly and properly, whether it starts with a phone call, a web form or an email.",
    capabilities: [
      {
        id: "voice-receptionist",
        name: "AI voice receptionist",
        summary: "Answers calls in a natural voice, using your services, prices, hours and rules.",
        does: [
          "Picks up when your team can't, including evenings and weekends",
          "Answers common questions from your own approved information",
          "Captures the caller's details and the reason for the call",
          "Transfers urgent calls or sends you an instant summary",
        ],
        replaces: "Missed calls, voicemail tag and staff stopping work to answer the phone.",
      },
      {
        id: "inquiry-handling",
        name: "Customer inquiry handling",
        summary: "Replies to emails, web forms and messages with accurate, on-brand answers.",
        does: [
          "Reads each enquiry and works out what the customer needs",
          "Drafts or sends replies based on your knowledge base",
          "Routes anything complex to the right person with context attached",
        ],
        replaces: "A shared inbox that someone has to triage every morning.",
      },
      {
        id: "lead-qualification",
        name: "Lead qualification",
        summary: "Asks the questions your team would ask, then scores and routes the lead.",
        does: [
          "Collects budget, location, timing and job details",
          "Checks the lead against your criteria",
          "Sends good-fit leads straight to sales, politely declines the rest",
        ],
        replaces: "Discovery calls with people who were never going to buy.",
      },
      {
        id: "appointment-scheduling",
        name: "Appointment scheduling",
        summary: "Books, moves and confirms appointments against your real calendar.",
        does: [
          "Offers genuinely free slots from your calendar or job system",
          "Handles reschedules and cancellations without staff involvement",
          "Sends confirmations and reminders by SMS or email",
        ],
        replaces: "Back-and-forth messages to find a time, and no-shows nobody chased.",
      },
      {
        id: "follow-up",
        name: "Follow-up automation",
        summary: "Makes sure no customer is left waiting for a reply you meant to send.",
        does: [
          "Follows up after a call, visit or quote on a schedule you set",
          "Stops automatically when the customer responds",
          "Hands warm replies back to a person",
        ],
        replaces: "Sticky notes, memory and good intentions.",
      },
    ],
  },
  {
    id: "internal-operations",
    index: "B",
    name: "Internal Operations",
    short: "Admin that runs itself in the background.",
    outcome: "Your team stops re-typing, copying and checking, and your systems stay in sync without anyone touching them.",
    intro:
      "Most operational time is lost in the gaps between tools. These systems read documents, move data and keep records consistent so your people can do the work only they can do.",
    capabilities: [
      {
        id: "document-processing",
        name: "Document processing",
        summary: "Reads invoices, forms, contracts and certificates, and files what matters.",
        does: [
          "Accepts documents from email, upload or a shared folder",
          "Classifies each document and extracts the key fields",
          "Flags low-confidence results for a quick human check",
        ],
        replaces: "Opening PDFs one by one and typing them into another system.",
      },
      {
        id: "email-automation",
        name: "Email automation",
        summary: "Sorts, labels, drafts and actions routine email.",
        does: [
          "Categorises incoming mail by type and urgency",
          "Drafts replies for routine requests",
          "Creates tasks or records from emails automatically",
        ],
        replaces: "An inbox that sets everyone's priorities for the day.",
      },
      {
        id: "data-extraction",
        name: "Data extraction",
        summary: "Turns unstructured text into clean, structured records.",
        does: [
          "Pulls names, dates, amounts and references from any text",
          "Validates against rules you define",
          "Writes the result to a spreadsheet, database or app",
        ],
        replaces: "Copy and paste between documents and spreadsheets.",
      },
      {
        id: "crm-sync",
        name: "CRM synchronisation",
        summary: "Keeps your CRM accurate without anyone updating it by hand.",
        does: [
          "Creates and updates contacts from calls, forms and emails",
          "Logs every interaction against the right record",
          "Keeps tools in sync in both directions",
        ],
        replaces: "A CRM that's always a week out of date.",
      },
      {
        id: "admin-workflows",
        name: "Administrative workflows",
        summary: "Automates the multi-step routines your team repeats every week.",
        does: [
          "Onboarding packs, compliance reminders, job sheets, timesheets",
          "Approvals routed to the right person with one-click decisions",
          "A full log of what ran, when and why",
        ],
        replaces: "Checklists that live in someone's head.",
      },
    ],
  },
  {
    id: "sales-growth",
    index: "C",
    name: "Sales & Business Growth",
    short: "More revenue from the leads and customers you already have.",
    outcome: "Fewer opportunities slip through, past customers come back, and you can see what's working.",
    intro:
      "Growth usually isn't about more leads. It's about following up properly on the ones you have. These systems do the consistent, unglamorous work that turns interest into revenue.",
    capabilities: [
      {
        id: "lead-management",
        name: "Lead management",
        summary: "One pipeline for every lead, from every source, with the next step always clear.",
        does: [
          "Captures leads from forms, calls, portals and email",
          "De-duplicates and enriches each record",
          "Assigns owners and reminds them of next actions",
        ],
        replaces: "Leads scattered across inboxes, notebooks and portals.",
      },
      {
        id: "quote-follow-up",
        name: "Quote follow-ups",
        summary: "Chases every quote politely and persistently until you get an answer.",
        does: [
          "Sends a personal follow-up after each quote",
          "Answers common questions and handles objections you've approved",
          "Updates the deal stage when the customer replies",
        ],
        replaces: "Quotes sent and never mentioned again.",
      },
      {
        id: "reactivation",
        name: "Customer reactivation",
        summary: "Brings back past customers at the right moment with a relevant reason.",
        does: [
          "Finds customers due a service, renewal or check-in",
          "Sends personal messages, not bulk blasts",
          "Books the ones who reply",
        ],
        replaces: "A customer list that never gets used.",
      },
      {
        id: "reporting",
        name: "Reporting and analytics",
        summary: "Automatic reports on the numbers you actually run the business by.",
        does: [
          "Pulls data from your tools into one place",
          "Weekly summaries in plain English",
          "Alerts when something needs attention",
        ],
        replaces: "Building the same spreadsheet every Monday.",
      },
      {
        id: "marketing-workflows",
        name: "Marketing workflow automation",
        summary: "Runs the repetitive parts of marketing so it actually gets done.",
        does: [
          "Review requests after completed jobs",
          "Content repurposing and scheduling from approved material",
          "Nurture sequences triggered by real customer behaviour",
        ],
        replaces: "Marketing that only happens when there's spare time.",
      },
    ],
  },
];

/** Tools and channels we typically connect. Generic categories, not partner claims. */
export const connections = [
  "Phone lines and call forwarding",
  "Email and shared inboxes",
  "Website forms and live chat",
  "Calendars and booking tools",
  "CRMs and job management systems",
  "Accounting and invoicing software",
  "Spreadsheets and databases",
  "Property and recruitment portals",
  "SMS and WhatsApp messaging",
  "Cloud storage and document folders",
];
