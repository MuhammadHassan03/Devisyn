export interface Phase {
  n: string;
  name: string;
  summary: string;
  happens: string[];
  youGet: string;
  yourTime: string;
}

/** Durations here are the studio's own working norms. Edit them if they change. */
export const phases: Phase[] = [
  {
    n: "01",
    name: "Workflow Assessment",
    summary: "We map how work moves through your business today and find where time and revenue leak.",
    happens: [
      "A 45-minute call about your day-to-day operations",
      "We trace two or three workflows from first contact to completion",
      "We look at the tools you already use and what they can connect to",
    ],
    youGet: "A short written summary of the automation opportunities we'd prioritise, and why. Yours to keep, whether or not you work with us.",
    yourTime: "About an hour",
  },
  {
    n: "02",
    name: "Design",
    summary: "We design the system on paper before anything is built, so there are no surprises.",
    happens: [
      "A workflow diagram of every step, decision and handoff",
      "The rules, tone and limits the system will follow",
      "A fixed scope, timeline and price in a written proposal",
    ],
    youGet: "A blueprint you sign off. Nothing is built until you're happy with it.",
    yourTime: "One review call",
  },
  {
    n: "03",
    name: "Build and integrate",
    summary: "We build the system, connect it to your tools and test it against real scenarios.",
    happens: [
      "Built on proven platforms and custom code where it's needed",
      "Tested with your real examples before any customer sees it",
      "A gradual launch, starting with one channel or team",
    ],
    youGet: "A working system, documentation, and a walkthrough for your team.",
    yourTime: "A handful of short check-ins",
  },
  {
    n: "04",
    name: "Run and improve",
    summary: "We monitor, maintain and improve the system as your business changes.",
    happens: [
      "Monitoring and alerts if anything fails",
      "Regular reviews of what the system handled and where it can do more",
      "Changes when your services, prices or processes change",
    ],
    youGet: "A system that keeps working, and a clear view of what it's doing for you.",
    yourTime: "A monthly review, if you want one",
  },
];

export const principles = [
  {
    title: "Outcomes before technology",
    text: "We start from the hours and revenue at stake, not from a tool we want to sell. Sometimes the right answer is a simpler fix.",
  },
  {
    title: "People stay in control",
    text: "Every system has clear limits, human handoff for anything sensitive, and a log of what it did. AI is disclosed where customers interact with it.",
  },
  {
    title: "You own what we build",
    text: "Workflows, prompts, data and documentation are yours. No lock-in, and a clean handover if you ever move on.",
  },
  {
    title: "Honest about what's possible",
    text: "If something can't be automated reliably, we'll say so. We'd rather build one system that works than five that almost do.",
  },
];

export const processFaq = [
  {
    q: "What does the Workflow Assessment cost?",
    a: "Nothing. It's a working session, not a sales pitch, and the written summary is yours to keep whether or not we work together.",
  },
  {
    q: "Do we need to change the software we use?",
    a: "Usually not. We connect to the tools you already have wherever possible. If a tool genuinely can't be connected, we'll explain the options.",
  },
  {
    q: "How long does a typical build take?",
    a: "A focused system, such as call answering with booking, usually takes two to four weeks from sign-off. Larger, multi-step operations are phased so you see value early.",
  },
  {
    q: "What happens if the AI gets something wrong?",
    a: "Systems are designed with limits: they only answer from approved information, hand over when unsure, and log every action. Low-confidence results are flagged for a person to check.",
  },
  {
    q: "How is my customers' data handled?",
    a: "We use reputable providers, minimise what is stored, and design with UK GDPR in mind. We'll document where data goes as part of the design phase.",
  },
  {
    q: "How is pricing structured?",
    a: "A fixed price for design and build, agreed in writing before work starts, then a monthly fee for running and improving the system. You'll know the numbers before you commit.",
  },
];
