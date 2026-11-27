/** The one place the public URL is read. Set NEXT_PUBLIC_SITE_URL (for example https://devisyn.com) to switch domains. */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://devisyn.vercel.app").replace(/\/+$/, "");

/** Optional booking link (Cal.com etc). When set, the Contact page offers it next to the form. */
export const BOOKING_URL = process.env.NEXT_PUBLIC_BOOKING_URL || "";

export const CTA = {
  primary: { label: "Book a Workflow Assessment", href: "/contact" },
  secondary: { label: "Explore Our Solutions", href: "/solutions" },
} as const;

export const site = {
  name: "Devisyn",
  tagline: "Less manual work. More business moving forward.",
  description:
    "Devisyn builds AI-powered systems that automate customer communication, operations and repetitive workflows for growing businesses in the UK and beyond.",
  locale: "en_GB",

  nav: [
    { label: "Solutions", href: "/solutions" },
    { label: "Industries", href: "/industries" },
    { label: "How We Work", href: "/how-we-work" },
    { label: "About", href: "/about" },
  ],

  contact: {
    email: "devisynstudio@gmail.com",
    linkedin: "https://linkedin.com/company/devisynstudio",
    instagram: "https://www.instagram.com/devisynstudio/",
    form: {
      fields: {
        name: "Your name",
        business: "Business name",
        type: "Industry",
        email: "Work email",
        phone: "Phone (optional)",
        message: "Which task takes up the most time? (optional)",
      },
      messagePlaceholder: "For example: we re-type every enquiry from email into our CRM, and chase quotes by hand.",
      businessTypes: [
        "Home services (plumbing, HVAC, roofing, electrical, cleaning)",
        "Estate or letting agency",
        "Property management",
        "Recruitment",
        "Accounting or bookkeeping",
        "Consulting or other professional services",
        "Auto repair",
        "Salon or appointment-based business",
        "Other",
      ],
      submit: "Request my assessment",
      sending: "Sending…",
      fieldErrors: {
        required: "This field is required.",
        invalid: "Please check this one.",
        invalidEmail: "Enter a valid email address.",
        invalidPhone: "Enter a phone number, or leave it empty.",
        tooLong: "That is a little too long.",
      },
      error: "We couldn't send that just now.",
      errorFallback: "Please email us directly at",
      rateLimited: "That's a lot of tries in a row. Please wait a few minutes, or email us directly at",
      note: "We use these details only to arrange your assessment. No mailing lists.",
      successTitle: "Thank you. Your request is in.",
      successText:
        "We'll reply within one working day to arrange a time. If you mentioned a task above, we'll come prepared with questions about it.",
    },
  },

  founder: {
    name: "Muhammad Hassan",
    role: "Founder and lead engineer",
    intro:
      "I'm a full-stack and automation engineer. I started Devisyn because most small businesses I spoke to were losing hours every week to work a well-built system could do: re-typing, chasing, copying between tools, answering the same questions.",
    paragraphs: [
      "I design, build and support every Devisyn system myself, so the person who scopes your workflow is the person who writes the code and answers when something needs changing.",
      "Devisyn is a young studio. You won't find testimonials or client logos here yet, and I won't invent any. When clients agree to share their results, they'll be published here with their names on them. Until then, the demonstrations on this site show exactly what we build, and the assessment shows what it would do for you.",
    ],
    facts: [
      { label: "Discipline", value: "Full-stack and automation engineering" },
      { label: "Based in", value: "Pakistan, working remotely" },
      { label: "Clients in", value: "The UK first, and internationally" },
      { label: "Works on", value: "Every project, start to finish" },
    ],
    /** Personal LinkedIn profile. Leave empty to hide the link. */
    linkedin: "",
  },

  footer: {
    statement: "Less manual work.\nMore business moving forward.",
    copyright: "© 2026 Devisyn",
  },

  legal: {
    updated: "Last updated: 27 November 2026",
    privacy: {
      title: "Privacy policy",
      description: "What Devisyn collects through its website, why, and how to ask us to delete it.",
      sections: [
        {
          heading: "Who we are",
          body: [
            "Devisyn is an automation studio. For any question about your data, email devisynstudio@gmail.com.",
          ],
        },
        {
          heading: "What we collect",
          body: [
            "If you use the assessment form we collect what you type into it: your name, business name, industry, email address and, if you choose to give them, a phone number and a note about your workflow. We also record the page you sent it from and any campaign tags in the link you followed, so we know which of our pages are useful.",
            "Our hosting provider records basic technical data when you visit, such as IP address, browser type and the pages requested. We use privacy-friendly analytics that count visits without cookies and without identifying you personally.",
          ],
        },
        {
          heading: "Why we use it (lawful basis)",
          body: [
            "We use your form details to respond to your request and arrange your assessment. Our lawful basis under UK GDPR is your request (steps prior to entering a contract) and our legitimate interest in replying to enquiries. We do not sell your information and we do not add you to marketing lists.",
          ],
        },
        {
          heading: "How we contact businesses",
          body: [
            "We sometimes contact businesses using details they publish themselves, such as the email address on their website, to offer an assessment that is relevant to them. To opt out, reply \"no thanks\" or email devisynstudio@gmail.com. We keep the address on a do-not-contact list only so we never contact it again, and delete everything else on request.",
          ],
        },
        {
          heading: "Where it goes",
          body: [
            "Form submissions are emailed to us through our email delivery provider and may be added to a private spreadsheet we use to track enquiries. This site is hosted on Vercel. These providers process data on our behalf and may store it outside the UK under appropriate safeguards.",
          ],
        },
        {
          heading: "How long we keep it",
          body: ["We keep enquiry details for as long as we need them to deal with your request or run work you asked us to do, then delete them."],
        },
        {
          heading: "Your rights",
          body: [
            "You can ask us what we hold about you, ask us to correct it, or ask us to delete it. Email devisynstudio@gmail.com from the address you used. You can also complain to the Information Commissioner's Office (ico.org.uk).",
          ],
        },
      ],
    },
    terms: {
      title: "Terms of use",
      description: "The plain-language terms for using the Devisyn website.",
      sections: [
        {
          heading: "Using this site",
          body: [
            "This website describes Devisyn's services. You can browse it and use the form for genuine enquiries. Please do not misuse the form, try to break the site or send spam.",
          ],
        },
        {
          heading: "Demonstrations are simulated",
          body: [
            "The product demonstrations on this site are simulated with example data to show how our systems behave. They are not recordings of real customers. Real results depend on your business and nothing here is a guarantee of a particular outcome.",
          ],
        },
        {
          heading: "Services and agreements",
          body: [
            "Anything we agree with you for paid work is set out in a written proposal and agreement, not on this website.",
          ],
        },
        {
          heading: "Our content",
          body: ["The text, design and brand on this site belong to Devisyn. Please ask before reusing them."],
        },
        {
          heading: "Changes and contact",
          body: ["We may update these terms and the date above will change when we do. Questions: devisynstudio@gmail.com."],
        },
      ],
    },
  },
};

export type LegalDoc = (typeof site.legal)["privacy"];
