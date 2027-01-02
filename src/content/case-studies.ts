import type { ClientId } from "./clients";
import { FOUNDERS_WORK, MORE_WORK } from "./more-case-studies";

/**
 * Case studies. Client names and logos come from clients.ts. Nothing here is invented: where a fact or a figure hasn't been
 * confirmed yet, the field is left out and the page leaves out that section.
 */

/** Filters on the case studies page. By type of work, never by industry. */
export const WORK_TYPES = [
  "AI agents",
  "Data and search",
  "Operations platforms",
  "Automations",
  "AI products",
  "Founders",
] as const;

/** AI training is too small a group for a filter of its own, so it shows under All work. */
export type WorkType = (typeof WORK_TYPES)[number] | "AI training";

export type Result = {
  /** What changed, without a number. */
  line: string;
  /** Only once the client has confirmed it. Replaces the line. */
  figure?: { value: string; caption: string };
};

export type CaseStudy = {
  slug: string;
  client: ClientId;
  title: string;
  type: WorkType;
  /** Founders: work they did before or beside Agilemorph, not Agilemorph client work. */
  tier: "flagship" | "more" | "founders";
  status?: "In progress";
  engagement?: string;
  /** The first result is the one on the card. */
  results: Result[];
  built?: string;
  problem?: string;
  embedded?: string;
  /** A paragraph, or a list where there are several separate parts. */
  does?: string | string[];
  solved?: string;
  guardrails?: string;
  stack?: string[];
};

export const FLAGSHIPS: CaseStudy[] = [
  {
    slug: "industrial-directory-plain-language-search",
    client: "industrial-directory",
    title: "An industrial directory buyers can search in plain words",
    type: "Data and search",
    tier: "flagship",
    engagement: "Product rebuild",
    results: [
      { line: "Buyers find a supplier by typing one plain sentence" },
      { line: "Suppliers can see whether AI assistants recommend them" },
      { line: "The sales team gets a ready list of suppliers AI never names" },
    ],
    built: "Plain-language supplier search and an AI Visibility Index",
    problem:
      "Buyers had to click through old category pages to find a supplier. Suppliers had no idea whether ChatGPT named them when buyers asked it for recommendations.",
    does:
      "Buyers type what they need in plain words, such as laser-cut aluminium near Chicago, and get matching suppliers with contact details and a quote request. The AI Visibility Index shows which suppliers AI assistants name, by category and state.",
    solved:
      "We rebuilt the legacy directory around plain-language search. For the index, we ask AI the same buying questions for each category and state, match every answer to a real company record, and score it.",
    guardrails:
      "Every AI answer is matched to a real company record before it counts, so the index scores real suppliers, not names the model made up.",
    stack: ["Search-enabled LLM runs", "Entity matching", "Scoring pipeline"],
  },
  {
    slug: "company-search-data-enrichment",
    client: "business-data",
    title: "Company search built on data that was cleaned first",
    type: "Data and search",
    tier: "flagship",
    engagement: "Data clean-up, then product build",
    results: [
      { line: "More records a sales rep can actually call and email" },
      { line: "Companies searchable by filter or by drawing on a map" },
    ],
    built: "A data enrichment pipeline and a company search product on top of it",
    problem:
      "Business data goes out of date quickly, and a stale record means a call or a letter that goes nowhere. Finding the right list of companies also took too long.",
    does:
      "A sales rep filters companies by industry, location and size, draws an area on a map, then switches to the people who work there. Behind it, a pipeline cleans and enriches the records.",
    solved:
      "We added phones and emails, removed duplicates, standardised job titles and fixed industry codes. Then we built the search product on top.",
    stack: ["Python", "pandas", "Enrichment APIs", "Map search", "MCP"],
  },
  {
    slug: "freight-quote-intake-agent",
    client: "customs-logistics",
    title: "Quote requests read, logged and answered from the inbox",
    type: "AI agents",
    tier: "flagship",
    engagement: "Build, then a follow-on migration a year later",
    results: [
      { line: "Customers get a reference number without waiting for someone to retype their email" },
      { line: "A year later, the client asked us back to move it to their new setup" },
    ],
    built: "A quote intake agent and a sales research tool",
    problem:
      "Freight quote requests arrive by email in every format, often with details missing. The pricing team had to read each one, chase the gaps and retype it. Sales had a second problem: import records show what a company ships, but there are too many rows to read by hand.",
    does:
      "The agent reads each email, pulls out route, equipment, weight and volume, gives the request a reference number and logs it. It replies to the customer and asks for anything missing. The research tool pulls an importer's customs records and writes a one-page sales summary.",
    solved:
      "We gave the agent the client's own location and container codes, plus rules that stop it from guessing. For research, a service on the client's own cloud collects the records, does the maths and saves the results.",
    guardrails:
      "If a detail is missing, the agent asks the customer instead of guessing. In the research tool, code does the maths and AI only writes the summary, so the numbers come from the data.",
    stack: ["n8n", "Python", "FastAPI", "AWS", "MySQL", "Airtable", "Outlook"],
  },
  {
    slug: "ai-engineering-agents-in-slack",
    client: "ai-coaching",
    title: "Deeply Brain: ten AI agents that code, test and debug from Slack",
    type: "AI agents",
    tier: "flagship",
    engagement: "Built for the client's own engineering team, alongside the product",
    results: [
      {
        line: "Small bug fixes and clean-up tickets closed by agents, with a person reviewing only the final PR",
        figure: {
          value: "About 95%",
          caption: "of the small bug-fix and clean-up tickets routed to the agents were closed by them, with a person reviewing only the final PR",
        },
      },
      {
        line: "Everything driven from Slack threads",
        figure: { value: "10 agents", caption: "and 6 integrations, all driven from Slack threads" },
      },
      {
        line: "PRs checked and incidents diagnosed in minutes",
        figure: { value: "90 seconds", caption: "or so for a PR's visual check, and 10 to 15 minutes for an incident diagnosis" },
      },
    ],
    built: "Ten AI engineering agents, each triggered from Slack",
    problem:
      "A small team was shipping a consumer AI product fast. Bug reports, Sentry errors, tech debt, QA and incident investigation all competed for the same few engineers, and most of that work was repetitive: reading logs, reproducing bugs, checking screenshots, writing test plans.",
    embedded:
      "We built it into the team's own Slack, around the tools they already used: GitHub, Sentry, PostHog, Supabase and Notion. A request in a Slack thread is routed to the right agent, and every result lands back in that thread, so nobody has to learn a new tool.",
    does: [
      "The main coding agent takes features, fixes and refactors through to a draft PR in 10 to 30 minutes.",
      "Diagnose runs a five-phase incident investigation across Sentry, Supabase, PostHog and git in 10 to 15 minutes. Fix-Approval implements its fix after a one-word yes.",
      "Chore sweeps tech debt: Opus reads the codebase and every Sentry issue and writes a plan, then Sonnet applies it.",
      "Issue Intelligence analyses the whole GitHub backlog and posts a root cause, plan and confidence score on each issue.",
      "Proof checks a PR's preview in about 90 seconds, with screenshots and a video.",
      "Three QA agents cover site-wide audits, generated Playwright tests and human-readable test plans.",
      "Deploy HTML puts a page on GitHub Pages in about a minute.",
    ],
    solved:
      "Each job is split between models: Opus plans and validates, Sonnet does the work, so cost goes where judgement matters. Diagnose is built on an incident-review method: it builds a timeline, tests two or three competing hypotheses and names every contributing factor, not a single root cause. The agents load 241 of the company's strategy docs as background knowledge, and the system runs in Docker with 15 start-up phases for crash recovery and clean-up.",
    guardrails:
      "Every PR is a draft, and a push guard enforces the branch rules, so nothing reaches the main branch without a person. Fixes need an explicit approval in the thread. Proof posts nothing unless Claude has checked every screenshot. QA reports post raw script output, so findings cannot be made up. Retries are idempotent, failed tasks go to a dead-letter queue, and duplicate requests are blocked.",
    stack: ["Claude Opus 4.7 and Sonnet 4.6", "Slack (Socket Mode)", "GitHub", "Notion", "Sentry", "PostHog", "Supabase via MCP", "Playwright", "Docker"],
  },
  {
    slug: "manufacturer-africa-factory-floor",
    client: "agro-processing",
    title: "Factory records moved off paper and Excel",
    type: "Operations platforms",
    tier: "flagship",
    status: "In progress",
    engagement: "Forward Deployed Engineering retainer",
    results: [
      { line: "The owner sees problems as they happen, not a week late" },
      { line: "Suppliers compared by rejection rate, not gut feel" },
      { line: "Weight disputes traced in minutes, not days" },
    ],
    built: "One real-time platform from the gate to the warehouse to production",
    problem:
      "The factory kept production, stock and gate records in paper registers, and staff typed them into Excel at the end of the day. The owner, in another country, saw problems a week late.",
    embedded:
      "We went to the factory and worked with the people who keep the registers. We mapped how data really moves, from the gate to the warehouse to production, before we built anything.",
    does:
      "The platform follows every truck from gate to warehouse to production. The owner sees intake, rejections, supplier quality, transfers and weight losses in one place, with a full history of who entered what.",
    solved:
      "We replaced the registers with one real-time database, a role for each user, a quality approval step and red flags on mismatched weights. AI monitoring is in progress.",
    guardrails:
      "Every entry carries who made it and when. Mismatched weights are flagged instead of passing silently.",
    stack: ["Real-time database", "Role-based web app"],
  },
  {
    slug: "luxury-watch-marketplace-ai-sales-agent",
    client: "watch-marketplace",
    title: "A storefront, CRM and AI sales agents for a watch dealer",
    type: "AI agents",
    tier: "flagship",
    status: "In progress",
    engagement: "Ongoing build",
    results: [
      { line: "Every enquiry captured in one place, with a clear owner" },
      { line: "Buyers get answers outside working hours" },
      { line: "Every closed lead has an outcome and a reason" },
    ],
    built: "A new storefront, a lead pipeline and CRM, and AI agents on WhatsApp, Telegram and voice",
    problem:
      "Listings and blog posts were slow to update. Enquiries arrived by web forms, email, phone, WhatsApp and Telegram with no single record and no clear owner. Only the sales team could answer buyers' questions, and only in working hours.",
    embedded:
      "We worked inside the dealer's real sales channels. Customers already message on WhatsApp and Telegram, so the agent lives there instead of in a new widget. The CRM was rebuilt around how the reps actually work.",
    does:
      "Every form, the voice assistant and the chat agents write to one lead database, and an alert names the owner. The AI agent searches the live catalogue, sends real photos and videos of a watch, answers common questions and hands over to a rep.",
    solved:
      "We moved the catalogue and blog into a content system the team can edit, and redesigned the site page by page for mobile. The agents run on one loop with an adapter per channel, so a new channel doesn't mean a new agent.",
    guardrails:
      "The agent may send only a listing's own verified photos and videos, and records a reason for every handover. AI updates can never overwrite a status a person set, and customers can opt out of follow-ups.",
    stack: ["Next.js", "Sanity", "Supabase", "FastAPI", "Claude", "Gemini", "Vapi", "WhatsApp", "Telegram"],
  },
  {
    slug: "restaurant-group-stock-control",
    client: "restaurant-group",
    title: "Stock control from the central store to each kitchen",
    type: "Operations platforms",
    tier: "flagship",
    engagement: "Platform build",
    results: [
      { line: "Every transfer has a name and a time on it" },
      { line: "Kitchens and the store work from one shared record" },
      { line: "The month-end count starts from a known number" },
    ],
    built: "One platform for requests, supplier bills, transfers, closing counts and reports",
    problem:
      "Chefs ordered stock on WhatsApp. Expenses sat in Tally and reports in Excel. It was hard to tell what had arrived where, and the owner saw the full picture only at the end of the month.",
    does:
      "Chefs request stock from a phone. The store manager approves, trims or rejects it. Stock leaves the count only when the kitchen confirms receipt. The owner sees stock value, low items and daily buying each morning.",
    solved:
      "We built one platform for requests, supplier bills, transfers, closing counts and reports. Every action carries a name and a time.",
    guardrails: "Expenses need a bill photo, and large ones wait for head office approval.",
    stack: ["Django", "React", "PostgreSQL"],
  },
  {
    slug: "marketing-agency-content-system",
    client: "marketing-agency",
    title: "A content system with a memory for every client",
    type: "AI products",
    tier: "flagship",
    status: "In progress",
    engagement: "Product build",
    results: [
      { line: "Every client account run from one system" },
      { line: "The team sees what is due, pending and approved each month" },
      { line: "Nothing goes out without a person's approval" },
    ],
    built: "A content platform that keeps each client's brief, voice and monthly plan",
    problem:
      "The team writes content for dozens of client businesses. Each has its own tone, keywords, rules and monthly quota, and that detail lived in spreadsheets, emails and people's heads.",
    does:
      "The system keeps each client's brief, voice, keywords and monthly plan in one place. AI writes outlines and drafts from that memory. A senior reviewer approves each piece or sends it back, and the client does the same.",
    solved:
      "We gave every client a memory that updates from feedback and approved examples. Several AI models handle planning, scoring and writing, with Langfuse tracking quality.",
    guardrails:
      "Nothing goes out without a person's approval, first from a senior reviewer and then from the client.",
    stack: ["Django", "Celery", "React", "Claude", "GPT", "Gemini", "Langfuse"],
  },
  {
    slug: "nyc-contractor-referral-rewards",
    client: "contractor",
    title: "Referral rewards, with the owner approving every payout",
    type: "Automations",
    tier: "flagship",
    engagement: "Automation build",
    results: [
      { line: "The owner approves every payout" },
      { line: "One reward per address, with a full record" },
    ],
    built: "A referral rewards engine across the tools the team already used",
    problem:
      "Referrals were the contractor's best source of jobs, but they were tracked by hand across three tools that did not connect. Someone checked each job, confirmed it closed, then sent the reward from another system.",
    embedded:
      "We built around the tools the team already used every day. The field team kept working in Housecall Pro, and the owner kept the final say on every payout.",
    does:
      "A customer shares a referral link and the new customer books through it. When the job finishes, the system checks the address, finds the referrer and queues the reward for the owner to approve.",
    solved:
      "We linked Housecall Pro, Referral Rocket, Tremendous and a Google Sheets ledger through Zapier.",
    guardrails:
      "Each building address counts once, so nobody gets paid twice for the same job. No reward goes out without the owner's approval.",
    stack: ["Zapier", "Housecall Pro", "Referral Rocket", "Tremendous", "Google Sheets"],
  },
  {
    slug: "whatsapp-deal-finder",
    client: "watch-dealer",
    title: "A WhatsApp deal finder for watches",
    type: "AI agents",
    tier: "flagship",
    engagement: "Prototype, then custom app",
    results: [
      { line: "Busy group chats turned into listings the dealer can search" },
      { line: "A price alert when the right watch appears" },
    ],
    built: "A tool that reads trading groups and turns messages into searchable listings",
    problem:
      "Dealers trade luxury watches in WhatsApp groups. Listings arrive every minute in shorthand, emojis and different currencies. Nobody can read them all, so good deals scroll past.",
    does:
      "The tool reads every group message and turns it into a listing with brand, model, condition, price, photo and a link to the seller. The dealer searches by reference number, sets price alerts and posts one request to all groups.",
    solved:
      "After a first version proved the idea, we moved to a custom app with its own database. AI separates real listings from chatter, and reposts are removed.",
    stack: ["Claude", "FastAPI", "Postgres", "WhatsApp API"],
  },
];

/** Everything on the case studies page. */
export const ALL_WORK: CaseStudy[] = [...FLAGSHIPS, ...MORE_WORK, ...FOUNDERS_WORK];

/** An entry gets a page once there is enough to say about it. */
export const hasPage = (study: CaseStudy) => Boolean(study.problem && study.does);

export const CASE_STUDIES = ALL_WORK.filter(hasPage);

export function getCaseStudy(slug: string) {
  return CASE_STUDIES.find((study) => study.slug === slug);
}
