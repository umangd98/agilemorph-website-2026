/**
 * Site copy. The marketing pages are written here, in code, so the site can be
 * read and reviewed as one piece. Only the blog lives in Sanity.
 *
 * House rules: spell the name "Agilemorph" (lowercase m). No em dashes. British
 * spelling. No figures beyond the approved ones (50+ projects, Toptal's top 3%) and
 * results a client has confirmed. Clients are named only once cleared: see
 * clients.ts.
 *
 * Say each thing once. The homepage covers what we do, the proof and how to
 * start; How we work has the detail; About is the people. Forward deployed
 * engineering is named on each page and defined in full only on How we work.
 */

import type { ClientId } from "./clients";

export const COMPANY = {
  name: "Agilemorph",
  /** Registered name, used only in the copyright line. */
  legalName: "AgileMorph Digital Accelerators",
  email: "info@theagilemorph.com",
  location: "Nagpur, India",
  bookingHref: "/contact#book",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/agilemorph/" },
    { label: "Instagram", href: "https://www.instagram.com/agilemorph/" },
    { label: "Facebook", href: "https://www.facebook.com/agilemorph" },
  ],
} as const;

export const SITE_TITLE = "Forward Deployed Engineering for AI | Agilemorph";

export const ONE_LINER =
  "We're a forward deployed engineering firm. We work out where AI fits in your business, build it into the systems you already run or from scratch, ship it, make sure your people use it, and keep improving it from their feedback.";

export const SITE_DESCRIPTION =
  "Agilemorph is a forward deployed engineering firm. Our engineers embed with your teams, build AI into the systems you run, and stay until it's used.";

/** The full definition. Shown once, at the top of How we work, and in llms.txt. */
export const FDE_EXPLAINER =
  "Forward deployed engineering means our engineers work inside your business, alongside your teams, instead of building from a requirements document at a distance. We learn how the work really happens, build AI into the systems you already run or build new ones where nothing fits, and keep improving it until people use it.";

export const FOOTER_TAGLINE =
  "Forward Deployed Engineering. AI built around how you work, adopted by your people, owned by you.";

export const NAV = [
  { label: "How we work", href: "/how-we-work" },
  { label: "Case studies", href: "/case-studies" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
] as const;

export const HERO = {
  label: "Forward deployed engineering for AI",
  heading: "Our engineers work inside your business and build AI your teams use.",
  body: "We find where AI pays off, build it into the systems you run or from scratch, put it live, and stay until your teams rely on it. You decide at every stage whether to continue.",
  demo: "What that looks like, team by team. Illustration, not client data.",
} as const;

export const PROOF = [
  "50+ projects delivered",
  "Engineers from Amazon and YC-backed startups",
  "On site or remote, wherever you are",
] as const;

/* -------------------------------------------------------------------------- */
/* Shared sections                                                             */
/* -------------------------------------------------------------------------- */

export const GAP = {
  heading: "Most AI projects stall between the demo and daily use.",
  body: "The demo works. Then the tool sits beside the systems people actually use, nobody changes how they work, and it is quietly switched off. The model is rarely the problem. Nobody stayed to make it fit.",
  symptoms: [
    "A pilot that never reached production.",
    "A tool that lives outside the systems your team uses.",
    "People drift back to the old way.",
    "Nobody can say whether it paid off.",
  ],
  closing: "We close that gap by working inside your business until the new way is the default.",
} as const;

export const COMPARISON = {
  heading: "What changes when the engineers sit with you",
  before: "A traditional IT vendor",
  after: "Agilemorph",
  rows: [
    ["Where the team works", "Offsite, from a requirements document", "Inside your business, beside your people"],
    ["How scope is set", "Fixed upfront, before anyone sees the work", "From what we observe with your teams"],
    ["What gets built", "A generic tool for people to learn", "Built around the work, in your systems or from scratch"],
    ["Who owns adoption", "Your team, after go-live", "We do, until usage data proves it works"],
    ["What happens after launch", "A handover and a support contract", "Improved every week from user feedback"],
  ],
} as const;

/**
 * The five stages of every engagement. The homepage plays them as a loop
 * (`verb`, `summary`); How we work sets out what each one involves (`work`),
 * what it leaves the client with (`get`) and where it sits in the contract.
 */
export const PHASES = [
  {
    name: "Find",
    part: "Free AI audit",
    verb: "We find where AI fits",
    summary: "We embed with your teams, see how the work really gets done, and find where AI pays off.",
    work: "We sit with the people who do the work and find where AI pays off.",
    get: "A report, with opportunities ranked and success criteria agreed upfront",
    decision: "Which workflow do we build first?",
  },
  {
    name: "Build",
    part: "Pilot",
    verb: "We build what fits",
    summary: "Built into the stack you already run, like your CRM, ERP, helpdesk or inbox, or built from scratch when nothing you have fits the work.",
    work: "We build the first workflow in your stack, or from scratch where nothing fits.",
    get: "Error handling, monitoring, audit logs and evals from the first build",
    decision: "Is it ready for real users?",
  },
  {
    name: "Ship",
    part: "Pilot",
    verb: "We ship it to production",
    summary: "Live with one team within weeks, in real work, measured against the criteria you agreed.",
    work: "It goes live with one team, in real work, so problems surface early.",
    get: "Results measured against the agreed criteria from day one",
    decision: "Did it meet the criteria?",
  },
  {
    name: "Adopt",
    part: "Rollout",
    verb: "We make sure it gets used",
    summary: "We train, nudge and measure usage until the new way is the default.",
    work: "We train people where they work, and follow up until the new way is the default.",
    get: "Usage measured per team, per person, per week",
    decision: "Is it ready to roll out?",
  },
  {
    name: "Iterate",
    part: "Rollout",
    verb: "We improve it from feedback",
    summary: "Every week we change it based on what users tell us, then take the same loop to the next team or workflow.",
    work: "We improve it every week from what users tell us, then start on the next workflow.",
    get: "A dedicated engineer on a monthly retainer",
    decision: "What do we take on next?",
  },
] as const;

/** What AI can do for a business, each with a client we built it for. Homepage only. */
export const USES: Array<{ title: string; body: string; client: ClientId; slug: string; proof: string }> = [
  {
    title: "Take routine work off your teams",
    body: "Agents read emails, tickets and documents, do the next step, and ask a person when they're unsure.",
    client: "customs-logistics",
    slug: "freight-quote-intake-agent",
    proof: "Quote requests read, logged and answered from the inbox",
  },
  {
    title: "Answer questions from your own data",
    body: "Staff ask in plain English and can check the query behind every answer.",
    client: "business-data",
    slug: "plain-english-database-search",
    proof: "Plain-English questions over a SQL database",
  },
  {
    title: "Reply to customers at any hour",
    body: "Agents answer on the channels people already use, and hand buyers to your team.",
    client: "watch-marketplace",
    slug: "luxury-watch-marketplace-ai-sales-agent",
    proof: "AI sales agents on WhatsApp, Telegram and voice",
  },
  {
    title: "Ship software faster",
    body: "Agents write, test and debug code, and your engineers approve every change.",
    client: "ai-coaching",
    slug: "ai-engineering-agents-in-slack",
    proof: "AI agents that code, test and debug from Slack",
  },
];

export const OWNERSHIP = {
  heading: "You stay in control",
  items: [
    ["Runs where you choose", "Your cloud or on-premise, in the systems you run or as new software on your stack."],
    ["People approve", "Anything uncertain goes to a person before it is saved."],
    ["Every change is logged", "What changed, where it came from and who confirmed it."],
    ["You own all of it", "Code, workflows, documentation and data."],
  ],
} as const;

export const FOUNDERS = [
  {
    trait: "Build fast",
    name: "Kaustumbh Jaiswal",
    role: "Co-founder and CTO",
    photo: "/team/kaustumbh-jaiswal.png",
    bio: "Former software engineer at Amazon. Has shipped AI products end to end for YC-backed startups, including autonomous agents, retrieval systems and real-time voice AI. Works as a forward deployed engineer himself, and leads architecture and on-site engineering.",
    stack: "Python, TypeScript and Java. LLM orchestration, evals on Langfuse, voice AI on Retell and Twilio.",
  },
  {
    trait: "Build right",
    name: "Umang Dhandhania",
    role: "Co-founder",
    photo: "/team/umang-dhandhania.png",
    bio: "Master's from Northwestern University. Has delivered enterprise software for US healthcare, manufacturing, retail, e-commerce and insurance clients. Brings the process rigour that regulated, large organisations need.",
    stack: "Enterprise delivery in regulated domains, from scope to sign-off.",
  },
] as const;

/** Questions the pages don't already answer. An optional link goes to the fuller answer. */
export const FAQ: ReadonlyArray<readonly [question: string, answer: string, link?: { label: string; href: string }]> = [
  [
    "What is forward deployed engineering?",
    "Engineers who work inside your business, beside the people who do the work, instead of building from a document at a distance.",
    { label: "How we work", href: "/how-we-work" },
  ],
  [
    "How is this different from an IT vendor or an AI agency?",
    "They usually build offsite from a document, hand over a system and count that as done. We work inside your business, set scope from what we observe, and own adoption after launch.",
    { label: "See the full comparison", href: "/how-we-work#comparison" },
  ],
  [
    "What systems do you work with?",
    "SAP, Salesforce, HubSpot, Zendesk, ERPs, CRMs, helpdesks, Microsoft 365, Google Workspace, WhatsApp Business, Shopify and custom software.",
  ],
  [
    "What does the AI audit cost?",
    "Nothing. You get the ranked list and a recommendation for what to build first, and pay only if you go ahead with a pilot.",
  ],
  ["How long until something is live?", "The first workflow is usually live in production within weeks of the audit."],
  ["Do you work on site?", "Yes, when the work needs it. Otherwise we work remote-embedded, with daily working sessions with your team."],
  ["What happens after it ships?", "We stay. We measure who uses it, collect feedback and ship improvements every week until it is the default way of working."],
  ["Do you only use no-code tools?", "No. We use Make, n8n and Zapier where they fit and write code in Python, TypeScript and Java where they don't."],
];

/* -------------------------------------------------------------------------- */
/* How we work                                                                 */
/* -------------------------------------------------------------------------- */

export const DISCOVERY_AUDIT = [
  ["Shadow", "Time with the people who do the work, from the front line to the back office."],
  ["Map", "Every data path, including email, chat, spreadsheets, calls and the systems you run."],
  ["Measure", "A baseline per team: time spent, update lag, data quality and active users."],
  ["Deliver", "The ranked report, and a recommendation for what to build first."],
] as const;

export const ADOPTION = [
  ["Adoption dashboard per team", "Who is using the new workflow, and who has gone back to the old one."],
  ["Data-quality score per record", "Completeness and freshness for every record written."],
  ["Automatic nudges", "A reminder goes out when a record goes stale."],
  ["Escalation to a manager", "If a nudge is ignored, the right manager hears about it."],
  ["Weekly review with your IT team", "Usage and data quality, reviewed together, with the next fix agreed."],
] as const;

export const CAPABILITIES = [
  {
    name: "Agents and custom software",
    body: "Read enquiries, tickets and documents, act through your tools, and hand anything unusual to a person. Where nothing you run fits, we build the application from scratch.",
    tools: "Claude, OpenAI, Python, TypeScript",
  },
  {
    name: "Capture into your system of record",
    body: "WhatsApp messages, voice notes, photos and email turned into validated records in your ERP or CRM.",
    tools: "WhatsApp Business, Claude, n8n, your ERP or CRM API",
  },
  {
    name: "Workflow automation and integration",
    body: "The repeated steps between SAP, Salesforce, your ERP, CRM and store, automated.",
    tools: "n8n, Make, Zapier, Salesforce, HubSpot, Shopify, Java",
  },
  {
    name: "Retrieval and document intelligence",
    body: "Answers grounded in your contracts, manuals and records, and scanned documents turned into structured data.",
    tools: "Python, Qdrant, Claude",
  },
  {
    name: "Real-time voice AI",
    body: "Voice agents that answer, qualify and route calls, with every outcome written into your systems.",
    tools: "Retell, Twilio",
  },
  {
    name: "Evals, monitoring and self-hosted AI",
    body: "MCP servers for governed access to your data, and evals so you can see quality and cost.",
    tools: "MCP, Langfuse, AWS, on-premise",
  },
] as const;

/** The one way to start, for any size of business. The last step is the client's decision. */
export const START = {
  heading: "Start with a free AI audit",
  intro: "No fee and no commitment. You pay only once you decide to build.",
  steps: [
    ["Tell us how the work flows today", "We start with a call, then sit with your teams to see how it really gets done."],
    ["You get a ranked list", "Where AI pays off, where it doesn't, and what to build first."],
    ["You decide", "Go ahead with a pilot, or stop there. No long contract before you've seen results."],
  ],
} as const;

/** Partner marks shown in the strip under the homepage hero. The full list is on About. */
export const PARTNER_STRIP = [
  ["Claude", "Service Partner"],
  ["Make", "Platinum Partner"],
  ["Microsoft", "Partner"],
  ["n8n", "Integration Partner"],
  ["Zapier", "Certified Expert"],
  ["Shopify", "Partner"],
] as const;

export const TRUST = {
  cta: "A call with our engineers, not a sales team.",
} as const;

export const CERTIFICATIONS = [
  ["Claude", "Service Partner"],
  ["Make", "Platinum Partner"],
  ["n8n", "Integration Partner"],
  ["Zapier", "Certified Expert"],
  ["Microsoft", "Partner"],
  ["Shopify", "Partner"],
  ["Upwork", "Top Rated"],
  ["Toptal", "Team vetted as top 3% talent"],
] as const;
