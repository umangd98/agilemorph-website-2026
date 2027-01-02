import type { CaseStudy } from "./case-studies";

/**
 * Every project that isn't a flagship: smaller client projects, then the work
 * our founders did before or beside Agilemorph. Same rules as case-studies.ts.
 * An entry without `problem` and `does` has no page yet and shows as a card.
 */

export const MORE_WORK: CaseStudy[] = [
  {
    slug: "listed-agro-processing-company",
    client: "agro-processing",
    title: "A manual sales process turned into data the owner can use",
    type: "Operations platforms",
    tier: "more",
    status: "In progress",
    engagement: "Forward Deployed Engineering",
    results: [{ line: "The sales pipeline, orders and buyer activity in one view" }],
    built: "A sales dashboard and an AI assistant that answers questions about sales",
    problem:
      "The team wanted its sales pipeline in one place, with a clearer view of where sales come from and what demand is coming.",
    embedded:
      "On-site discovery with the people who run sales, then a digital way to track the manual process they already follow. We are still building with them.",
    does:
      "A sales dashboard tracks the manual sales process in digital form. The owner can ask an AI assistant about sales in plain language, to attribute them and forecast future demand.",
  },
  {
    slug: "wealth-management-platform",
    client: "wealth-management",
    title: "Five disconnected apps merged into one wealth management platform",
    type: "Operations platforms",
    tier: "more",
    status: "In progress",
    engagement: "Platform consolidation and build",
    results: [{ line: "Five apps now run as one platform, with one login and one database" }],
    built: "One platform for the client portal, advisors, fees and research",
    problem:
      "The firm ran on five separate apps, each with its own address and login. Most kept their own client lists, so staff created the same client by hand in several places.",
    does: [
      "Staff sign in once and see only the apps and clients their role allows.",
      "The client portal covers onboarding, identity checks, contracts, portfolio performance and documents.",
      "The advisor hub holds client records, households, tasks, meetings, planning and compliance.",
      "Fees runs quarterly billing, from calculation and approval to invoices and the accounting export.",
      "Research gives AI-assisted analysis of SEC filings and earnings calls.",
    ],
    solved:
      "We moved the apps into one codebase mostly as they were, then converted them piece by piece, starting with a full rebuild of the advisor hub. AI coding agents do much of the building, with separate AI checkers for finance and code. The platform is in staging.",
    guardrails:
      "Advisors can reach only their own clients, enforced in the database itself. Billing holds an invoice when data is missing or mismatched instead of guessing, and every invoice needs two different signers.",
    stack: ["Express", "React", "PostgreSQL", "AWS Cognito", "Zoho Books"],
  },
  {
    slug: "plain-english-database-search",
    client: "business-data",
    title: "Plain-English questions over a SQL database",
    type: "Data and search",
    tier: "more",
    engagement: "Build",
    results: [{ line: "Staff ask in their own words and can check the query behind the answer" }],
    built: "A secure connection between Claude and the company's database",
    problem:
      "Only people who knew SQL could query the company's database, so every client question waited for one of them.",
    does:
      "Staff ask a question in plain English and get a structured answer, with the query shown so they can check it.",
    solved:
      "We built a secure MCP server between Claude and the database. It allows only safe, controlled queries and limits what each client can see.",
    stack: ["Claude", "MCP", "Python", "Microsoft SQL Server"],
  },
  {
    slug: "personalised-outreach-engine",
    client: "industrial-directory",
    title: "Personalised outreach, approved by a person",
    type: "AI agents",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "The sales team reviews emails instead of researching every company by hand" }],
    built: "A research and drafting engine for sales emails",
    problem:
      "Salespeople researched each prospect by hand. When time ran out, everyone got the same email with the name swapped.",
    does:
      "The tool reads public information about each company, decides whether it fits and shows its sources. It drafts a short email around a real event, such as an acquisition, plus follow-ups. A person approves every email.",
    solved:
      "Each company is scored against the sales team's own questions, so only good fits get an email. A monthly spend limit and a cost log keep AI costs in check. Approved emails go straight into the team's sending tool.",
    stack: ["LLM research and scoring", "Human approval", "Sending-tool integration"],
  },
  {
    slug: "agency-client-reporting",
    client: "marketing-agency",
    title: "Automated client reporting for a marketing agency",
    type: "Automations",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "No copying and pasting between reporting tools" }],
    built: "One reporting system with a plain-language summary for each client",
    problem:
      "Each month, staff copied numbers from several tools into slides, exported a PDF and emailed it, for every client.",
    does:
      "The team picks a client and a date range and gets a full report: traffic, sources, keyword rankings and how often AI assistants mention the client. An AI summary explains what changed, and the client opens it as a link.",
    solved:
      "We connected the reporting tools to one system. The team edits the summary, hides any metric and sees when the client opens the report.",
    stack: ["GA4", "Search Console", "Google Business Profile", "Ahrefs", "LLM summaries"],
  },
  {
    slug: "ai-workshops-infrastructure-company",
    client: "infrastructure",
    title: "Hands-on AI workshops for an infrastructure company",
    type: "AI training",
    tier: "more",
    engagement: "Workshop series",
    results: [{ line: "Teams learn on their own laptops, with our engineers in the room" }],
    built: "A hands-on AI workshop for people who haven't used it much",
    problem:
      "A large company wanted its teams using AI in their daily work, starting with people who had not used it much.",
    does:
      "A two-hour, hands-on workshop for small batches, with participants on their own laptops and our engineers in the room to help.",
    solved:
      "We started with a general first level for everyone, then built a session for the HR team around the work they actually do, rather than reusing generic material.",
  },
  {
    slug: "luxury-sourcing-dashboard",
    client: "reseller",
    title: "Sourcing dashboard for a luxury reseller",
    type: "Data and search",
    tier: "more",
    status: "In progress",
    engagement: "Phased build",
    results: [{ line: "Offers, matches and alerts in one place" }],
    built: "One dashboard for offers that used to scroll past in group chats",
    problem: "The owner sourced luxury goods by reading WhatsApp groups and replying by hand all day.",
    does:
      "One dashboard collects offers, matches them to what the owner needs, sends alerts and posts to the groups. Photo reading and delivery tracking are being added.",
    solved:
      "We reused the engine from our watch dealer project and shaped it to this catalogue and way of working, shipping in phases.",
    stack: ["Python", "Postgres", "Claude", "WhatsApp API"],
  },
  {
    slug: "real-estate-seller-outreach",
    client: "real-estate",
    title: "Seller outreach for a luxury real estate team",
    type: "Automations",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "The team starts with owner details and drafts, not a list of addresses" }],
    built: "Workflows for expired listings and listings close to expiring",
    problem:
      "When a listing expires, its owner may want a new agent. The team had to look up each owner, find contact details and write to them one by one.",
    does:
      "A listing email comes in, and the system finds each owner's contact details, adds them to the right email sequence and drafts a text and a personal video script.",
    solved:
      "One workflow handles expired listings and one handles listings close to expiring. Homes with no contact details stay on the sheet for a manual lookup, and people still send the texts themselves.",
    stack: ["n8n", "Apollo", "Contact lookup APIs", "Google Sheets"],
  },
  {
    slug: "transformer-maker-project-news",
    client: "transformers",
    title: "Daily project news for a transformer maker",
    type: "Automations",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "One short daily list replaces a search across many sites" }],
    built: "A daily list of new power projects, sent by email",
    problem:
      "New power projects mean new transformer orders, but the news is spread across many industry sites. Someone had to search and decide what mattered.",
    does:
      "Each day the system checks a set of industry sites, keeps the articles that fit the company's rules and summarises them. The sales contact gets one Excel list by email.",
    solved:
      "We turned the client's own criteria into filters, and kept the output a plain Excel file by email, so there was no new tool to learn.",
    stack: ["Web scraping", "AI filtering and summaries", "Excel", "Email"],
  },
  {
    slug: "fabric-brand-wholesale-ordering",
    client: "fabric-brand",
    title: "Wholesale ordering for a fabric brand",
    type: "Operations platforms",
    tier: "more",
    engagement: "Shopify build",
    results: [{ line: "Shops order online at any time, not only at trade shows" }],
    built: "Wholesale accounts, pricing and ordering on Shopify",
    problem:
      "The brand took wholesale orders at trade shows in a Google Sheet, one tab per order, and billed by hand.",
    does:
      "Quilt shops browse online, sign in to see wholesale prices and place their own orders. The store takes a deposit at order time and the rest when the fabric ships.",
    solved:
      "The client designed the look and we built the ordering behind it: products, wholesale accounts, tax ID and ship date fields, and invoices that handle part shipments.",
    stack: ["Shopify", "SparkLayer", "Shopify Flow"],
  },
  {
    slug: "insurance-claims-follow-up",
    client: "claims",
    title: "Claims follow-up automation",
    type: "Automations",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "When a claim changes status, the client gets the right email" }],
    built: "Status updates and contracts that go out from the sheets the team already used",
    problem: "Staff tracked leads and claims in Google Sheets and sent every update and contract by hand.",
    does:
      "When a claim changes status, the client gets the right email. The system fills in the correct contract for the claim type and state, ready for signature.",
    solved:
      "We kept the sheets the team already used and built the automation around them. Every message also copies into their claims system.",
    stack: ["Zapier", "Google Sheets", "Adobe Sign", "ClaimWizard"],
  },
  {
    slug: "voice-agent-live-lookup",
    client: "phone-qualification",
    title: "A voice agent that looks things up during the call",
    type: "AI agents",
    tier: "more",
    engagement: "Build",
    results: [{ line: "Callers get the answer on the call" }],
    built: "A voice agent that takes and makes calls",
    problem:
      "Staff spent a long time on each call asking questions and looking up a match. Scripted phone menus could not do the job.",
    does:
      "The agent takes and makes calls, picks each question from the last answer, looks up a match during the call, reads it back and sends a text afterwards.",
    solved:
      "A custom voice stack with tuned pauses, so the conversation feels natural. Each call saves a transcript and structured answers.",
    stack: ["Twilio", "Deepgram", "ElevenLabs", "LLM"],
  },
  {
    slug: "job-board-lead-finder",
    client: "b2b-services",
    title: "Leads from job boards",
    type: "Automations",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "Each good-fit company arrives with the people to contact" }],
    built: "Three linked automations from job listing to CRM",
    problem:
      "The team scanned job boards by hand for companies to pitch, then looked up contacts in spreadsheets.",
    does:
      "The system pulls new listings from several job boards, checks each company against the ideal customer profile and finds decision makers, with emails and a personal opener.",
    solved:
      "Three linked automations collect and clean listings, enrich and score companies, then send qualified contacts to HubSpot, skipping existing clients.",
    stack: ["Make", "Apify", "Airtable", "HubSpot"],
  },
  {
    slug: "lookalike-company-finder",
    client: "b2b-sales",
    title: "Lookalike company finder",
    type: "Automations",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "Every closed deal feeds the next prospect list" }],
    built: "A prospect list that starts from each new customer",
    problem:
      "After each closed deal, the team searched by hand for similar companies to sell to next. It took hours and produced duplicates.",
    does:
      "When a deal closes in HubSpot, the automation finds similar companies, checks each one and adds them to HubSpot and a Google Sheet.",
    solved:
      "We enrich the closed customer first, then combine AI search with Apollo data, remove duplicates and score each company.",
    stack: ["Make", "HubSpot", "Apollo", "LLM checks", "Google Sheets"],
  },
  {
    slug: "ebook-and-audio-generator",
    client: "media-company",
    title: "Ebook and audio generator",
    type: "AI products",
    tier: "more",
    engagement: "Build",
    results: [{ line: "Books and voiceovers made in-house" }],
    built: "A tool that turns a topic or script into a finished ebook and audio",
    problem:
      "The client wanted to sell ebooks based on long YouTube videos. Each book cost money to outsource and took days to make.",
    does:
      "The client enters a topic, pastes a script if there is one and sets a page count. The tool returns a finished, formatted ebook, and also turns long scripts into voiceover audio.",
    solved:
      "We split the job into research, outline, writing, formatting and a quality check, so each book meets its page target, then reused the pipeline for scripts and audio.",
    stack: ["Claude", "PDF generation", "Text to speech"],
  },
  {
    slug: "blog-rewriting-at-scale",
    client: "seo-agency",
    title: "Blog rewriting at scale",
    type: "Automations",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "A new brand needs one new row, not a new build" }],
    built: "A staged rewriting pipeline, with an editor reviewing every draft",
    problem:
      "The agency rewrites old blog posts so they rank better, and some of its clients have hundreds. Doing it all by hand was slow.",
    does:
      "The team moves a card and the next step runs. The system reads old posts, groups them by topic, recommends changes and writes new drafts. An editor reviews every draft.",
    solved:
      "We split the work into stages the team can check one by one, then added a voice profile per brand and automatic links between related articles.",
    stack: ["n8n", "Trello", "GPT", "Google Docs and Sheets"],
  },
  {
    slug: "nonprofit-registration-waitlists",
    client: "nonprofit",
    title: "Program registration and waitlists for a nonprofit",
    type: "Automations",
    tier: "more",
    engagement: "Build and handover",
    results: [{ line: "Seat limits apply on their own, and staff run it without us" }],
    built: "Sign-ups, seat counts and waitlists in Salesforce",
    problem:
      "The nonprofit runs small group programs with limited seats and needed a simple way to take sign-ups, track seats and manage waitlists.",
    does:
      "A person picks a group on a form. Salesforce registers them or adds them to the waitlist, based on open seats, and sends the right email.",
    solved:
      "We connected the form to Salesforce with a flow that matches sign-ups to groups and counts seats, and wrote a playbook so staff run it themselves.",
    stack: ["Salesforce", "Jotform"],
  },
  {
    slug: "lead-list-builder",
    client: "contact-center",
    title: "Lead list builder",
    type: "Data and search",
    tier: "more",
    engagement: "Build",
    results: [{ line: "Anyone on the team can build a clean contact list" }],
    built: "A simple web app that turns directories into contact lists",
    problem:
      "Building a list of target companies meant copying from directories and looking up contacts one by one.",
    does:
      "A non-technical user picks a directory, runs a search and downloads a clean Excel list of companies with contact details.",
    solved:
      "A simple web app collects directory results and enriches them, trying one data provider first and a second to fill the gaps.",
    stack: ["Custom web app", "LeadMagic", "Prospeo"],
  },
  {
    slug: "forest-restoration-project-tracking",
    client: "forest-restoration",
    title: "Project tracking rebuilt for a forest restoration company",
    type: "Operations platforms",
    tier: "more",
    engagement: "Audit and rebuild",
    results: [{ line: "Leaders see progress by country on one screen" }],
    built: "A rebuilt Airtable base with forms, views and a leadership screen",
    problem:
      "The project base had grown without shared rules, so it was hard to see who owned what and how each project was going.",
    does:
      "Field teams add work through forms with required fields. Leaders see milestones, overdue items and open decisions by country.",
    solved:
      "We audited every table, repaired links and formulas, set naming rules, then built the forms, views and leadership screen.",
    stack: ["Airtable"],
  },
  {
    slug: "landscaping-connected-systems",
    client: "landscaper",
    title: "Connected systems for a landscaping company",
    type: "Automations",
    tier: "more",
    engagement: "Six-month build",
    results: [{ line: "No double entry when a deal closes" }],
    built: "Sales, field work and fleet repairs connected end to end",
    problem:
      "Sales, field work and fleet repairs ran in separate tools. Staff retyped every won deal, and vehicle faults were easy to miss.",
    does:
      "A won deal creates the client, the site and the task list automatically. Crew leaders log hours, mileage and faults each day.",
    solved:
      "We connected the tools the company already used, with a stage check that stops unfinished deals from moving across.",
    stack: ["Zapier", "HubSpot", "Yeti", "Fleetio", "ClickUp", "Jotform"],
  },
  {
    slug: "book-launch-automation",
    client: "author",
    title: "Book launch automation",
    type: "Automations",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "Store, email list and affiliates working as one" }],
    built: "A connected launch, from opt-in to affiliate reward",
    problem:
      "The author had a book and a second program ready, but the store, email list and affiliate tools did not talk to each other.",
    does: "Each opt-in, purchase and affiliate sale triggers the right emails, rewards and dashboard updates.",
    solved:
      "We mapped the customer and affiliate journeys first, then built the automations and recorded how-to videos for the team.",
    stack: ["Make", "Shopify", "MailerLite", "GoAffPro", "Google Sheets"],
  },
  {
    slug: "pet-portrait-order-tracking",
    client: "pet-portraits",
    title: "Order tracking for a pet portrait brand",
    type: "Operations platforms",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "One board shows every order's stage" }],
    built: "An order board that updates itself from the store",
    problem:
      "Order updates sat in spreadsheets, emails and customer messages, so it was hard to say where an order was.",
    does:
      "Every Shopify order lands on a Notion board and moves through each stage. Support answers customers from one screen.",
    solved:
      "We connected Shopify, Notion, Slack and email, and kept sensitive customer data off the board.",
    stack: ["Zapier", "Shopify", "Notion", "Slack", "Gmail"],
  },
  {
    slug: "conference-sponsorship-finder",
    client: "events-team",
    title: "Conference sponsorship lead finder",
    type: "Automations",
    tier: "more",
    engagement: "Automation build",
    results: [{ line: "The sales team gets checked events without the search work" }],
    built: "A pipeline of upcoming conferences that take sponsors",
    problem:
      "The team searched for upcoming conferences by hand and read each site to see whether it sold sponsorships.",
    does:
      "The system looks months ahead, finds tech conferences, confirms each one takes sponsors and sends qualified events to sales.",
    solved:
      "Three linked automations find events, check them with AI and save the good ones, skipping duplicates and blocked names.",
    stack: ["Make", "Apify", "OpenAI"],
  },
  {
    slug: "bpo-workforce-platform",
    client: "bpo",
    title: "Workforce platform for a large outsourcing company",
    type: "Operations platforms",
    tier: "more",
    engagement: "Product build for our sister company",
    results: [{ line: "Managers see every agent and order live, across sites" }],
    built: "A real-time platform for agents, orders and reports",
    problem: "Managers could not see how agents spent their time or how long each order took across sites.",
    does: "Managers track every agent and order live, and leads and executives get role-based reports.",
    solved: "We took it from design to deployment, built to scale with demand.",
    stack: ["React", "NestJS", "PostgreSQL", "Docker"],
  },
  {
    slug: "fire-incident-reports",
    client: "property-adjuster",
    title: "Daily incident reports from emergency call audio",
    type: "Data and search",
    tier: "more",
    engagement: "Build",
    results: [{ line: "A checked list of addresses every day, with no manual listening" }],
    built: "A pipeline from call audio to a checked daily report",
    problem: "The firm listened for fire incidents by hand, which took time and missed some.",
    does:
      "Each day the system turns emergency call audio into text, finds and checks the addresses and sends an Excel report.",
    solved:
      "Audio is cleaned before transcription, AI pulls out addresses, and a mapping service confirms each one.",
    stack: ["Python", "Speech to text", "LLM extraction", "Mapping API"],
  },
  {
    slug: "whatsapp-groups-in-front",
    client: "luxury-travel",
    title: "WhatsApp groups inside Front",
    type: "Automations",
    tier: "more",
    engagement: "Integration build",
    results: [{ line: "WhatsApp handled from the team's normal inbox" }],
    built: "A custom connection between WhatsApp and Front",
    problem:
      "The team wanted WhatsApp group chats with attachments inside Front, which had no built-in support.",
    does: "Individual and group WhatsApp messages, with files, arrive in Front and the team replies from there.",
    solved: "We built a custom connection between the two systems.",
    stack: ["WhatsApp Business API", "Front API", "Twilio"],
  },
  {
    slug: "appointment-screening-calls",
    client: "growth-agency",
    title: "AI calls for booked appointments",
    type: "AI agents",
    tier: "more",
    engagement: "Build",
    results: [{ line: "Every booking gets a screening call and a reminder" }],
    built: "A voice agent for screening, reminders and missed calls",
    problem: "The agency needed someone to screen new bookings, remind people and chase missed calls.",
    does:
      "When someone books, an AI agent calls to screen them, reminds them before the meeting and retries if they miss it.",
    solved: "The voice agent is connected to Calendly and Google Sheets, so each call updates the record.",
    stack: ["Bland AI", "Calendly", "Google Sheets", "Zapier", "Make"],
  },
  {
    slug: "resort-operations-audit",
    client: "resort",
    title: "AI audit for a jungle resort",
    type: "Data and search",
    tier: "more",
    engagement: "Audit",
    results: [{ line: "One list of entries worth a look, by item and date" }],
    built: "An audit of stock and energy records, with an interactive dashboard",
    problem:
      "Stock, electricity and diesel were tracked in spreadsheets, where a typing error and real overuse look the same.",
    does:
      "The audit shows which entries do not add up and which days used more than usual for the number of guests.",
    solved:
      "Every entry is checked against stock maths, then use is compared on busy and quiet days, separating typing errors from real overuse.",
    stack: ["Python", "Data checks", "Interactive dashboard"],
  },
  {
    slug: "member-content-knowledge-base",
    client: "membership-business",
    title: "Knowledge base from member content",
    type: "Data and search",
    tier: "more",
    engagement: "Build",
    results: [{ line: "The bot answers only from content a person has approved" }],
    built: "A knowledge base that updates every week, and a Q&A bot on top",
    problem:
      "Useful articles and podcast notes sat behind a member login, and nobody had time to read and sort them.",
    does:
      "Each week the system finds new items, pulls key points and sends them for a person to check. Approved items feed a Q&A bot.",
    solved: "Monitored collection with a human approval step, so the bot answers only from checked content.",
    stack: ["Make", "Zapier", "Browse AI", "Airtable", "OpenAI"],
  },
  {
    slug: "sand-mining-operations",
    client: "sand-mining",
    title: "Operations platform for a sand mining company",
    type: "Operations platforms",
    tier: "more",
    status: "In progress",
    results: [{ line: "A platform for day-to-day operations, being built now" }],
  },
  {
    slug: "contractor-speed-to-lead",
    client: "home-services",
    title: "Speed-to-lead and booking for home-services contractors",
    type: "Automations",
    tier: "more",
    results: [{ line: "System design for answering, qualifying and booking every new lead" }],
  },
];

export const FOUNDERS_WORK: CaseStudy[] = [
  {
    slug: "autonomous-support-agent",
    client: "events-subscriptions",
    title: "A support agent that cancels subscriptions and issues refunds on its own",
    type: "Founders",
    tier: "founders",
    engagement: "Kaustumbh, as Senior AI Engineer",
    results: [
      { line: "Less manual work on cancellations", figure: { value: "45%", caption: "less manual work on cancellation and refund tickets" } },
      { line: "Accurate on intent", figure: { value: "98%", caption: "intent accuracy on a held-out set of labelled tickets" } },
      { line: "Runs at volume", figure: { value: "1,000", caption: "or so tickets handled a month" } },
    ],
    built: "An autonomous agent for cancellations and refunds",
    problem:
      "Cancellation and refund tickets were a constant, repetitive load on support. Each one meant reading the ticket, finding the subscription, cancelling and refunding by hand.",
    does:
      "The agent reads the ticket, works out what the customer wants, runs the cancellation and issues the refund.",
    solved:
      "Tool calling over the billing, subscription and refund APIs, on AWS infrastructure deployed end to end with Terraform. Evals run in CI: a golden ticket set for intent, an LLM judge for response quality and a human-labelled set for refund decisions.",
    guardrails:
      "The refund step checks for an existing refund first, so nobody is refunded twice. Failed refunds retry, then go to a person. High-value refunds and low-confidence tickets go to a person first.",
    stack: ["Python", "FastAPI", "OpenAI", "AWS", "Terraform"],
  },
  {
    slug: "pharmacy-phone-assistant",
    client: "pharmacy-startup",
    title: "An AI phone and SMS assistant for pharmacies",
    type: "Founders",
    tier: "founders",
    engagement: "Kaustumbh, as Senior Software Engineer",
    results: [{ line: "Routine calls answered without pulling staff away from patients" }],
    built: "A voice and SMS assistant, and a pharmacy dashboard",
    problem:
      "Pharmacy staff spend much of the day answering the phone about refills, hours and availability, which pulls them away from patients.",
    does:
      "An AI voice and SMS assistant answers the calls staff used to pick up by hand, alongside a new pharmacy dashboard.",
    solved:
      "Calls and texts come in through Twilio to a Retell AI voice agent on OpenAI. Kaustumbh built the dashboard's sign-in and early features.",
    stack: ["OpenAI", "Retell AI", "Twilio", "Python", "Django", "PostgreSQL"],
  },
  {
    slug: "credentialing-rule-engine",
    client: "credentialing",
    title: "A rule engine that replaced manual credential review",
    type: "Founders",
    tier: "founders",
    engagement: "Kaustumbh, as Senior Software Engineer",
    results: [
      { line: "Time back for every analyst", figure: { value: "1 hour", caption: "or so saved per analyst, per day" } },
      { line: "More reviews completed", figure: { value: "20%", caption: "or so more throughput" } },
    ],
    built: "An automatic document checker and an analyst dashboard",
    problem: "Analysts checked healthcare professionals' documents by hand against a long list of rules.",
    does:
      "A rule engine checks provider documents automatically, and a dashboard shows analysts exactly which rule failed and why.",
    solved:
      "Built in Java, Quarkus and GraalVM, within the company's HIPAA and SOC 2 program.",
    stack: ["Java", "Quarkus", "GraalVM", "React", "TypeScript", "Next.js"],
  },
  {
    slug: "ai-app-builder",
    client: "app-builder",
    title: "An AI app builder with metered credits",
    type: "Founders",
    tier: "founders",
    engagement: "Kaustumbh, as Senior Software Engineer",
    results: [{ line: "An agent that can safely work on real code, with usage billed by the credit" }],
    built: "A code generation agent and a credit billing system",
    problem:
      "Users describe an app and an agent builds it. That needs an agent that can safely work on real repos, and a way to charge for the AI and compute behind it.",
    does:
      "A code generation agent drives repo, file and build operations, and a Stripe credit system handles top-ups and usage metering.",
    solved:
      "The agent runs on RooCode with tool calling and MCP servers, alongside sign-in, an admin usage dashboard and deployment on AWS.",
    guardrails: "API specifications set the limits of what the agent may change.",
    stack: ["RooCode", "MCP", "FastAPI", "React", "Stripe", "PostgreSQL", "AWS EKS"],
  },
  {
    slug: "bancassurance-sales-platform",
    client: "insurer",
    title: "A platform for bank staff to sell insurance",
    type: "Founders",
    tier: "founders",
    engagement: "Kaustumbh, as Senior Software Engineer",
    results: [{ line: "Recommendations, applications and customer records in one place" }],
    built: "A platform for policy recommendations, applications and customers",
    problem: "Bank staff selling insurance needed recommendations, applications and customer records in one place.",
    does: "The platform covers policy recommendations, applications and customer management.",
    solved: "Built within the insurer's SOC 2 and data-protection controls for customer financial data.",
  },
  {
    slug: "textile-software-aws-costs",
    client: "textile-software",
    title: "A lower AWS bill for a textile manufacturing app",
    type: "Founders",
    tier: "founders",
    engagement: "Kaustumbh, as Senior Software Engineer",
    results: [
      { line: "A lower AWS bill", figure: { value: "43%", caption: "lower AWS bill" } },
      { line: "Faster APIs", figure: { value: "20%", caption: "faster APIs" } },
    ],
    built: "The app's backend, and a leaner AWS setup",
    problem: "A textile manufacturing app needed its backend built and its AWS costs brought down.",
    does: "The backend for the app, designed and delivered end to end.",
    solved: "Reworked the AWS setup with better load balancing and by dropping under-used instances.",
    stack: ["Python", "Django", "FastAPI", "MySQL", "AWS"],
  },
  {
    slug: "internal-coding-tool-desktop-app",
    client: "hospitality",
    title: "A desktop app for an internal coding tool",
    type: "Founders",
    tier: "founders",
    results: [{ line: "The company's own AI coding tool, as an Electron desktop app" }],
  },
  {
    slug: "crypto-strategies-own-wallet",
    client: "crypto-app",
    title: "Expert crypto strategies, run in your own wallet",
    type: "Founders",
    tier: "founders",
    engagement: "Founded and built by Kaustumbh",
    results: [
      { line: "Users", figure: { value: "1,500+", caption: "users" } },
      { line: "Assets", figure: { value: "$20K+", caption: "assets under management" } },
      { line: "Launch", figure: { value: "#2", caption: "Product of the Day on Product Hunt" } },
    ],
    built: "A mobile app, website and trading backend",
    problem:
      "Retail investors wanted to follow experienced traders without handing over custody of their funds.",
    does:
      "Users follow expert-curated strategies through their own exchange wallet, so the money never leaves it.",
    solved: "A Spring Boot backend on AWS, a React Native app and a Next.js site.",
    stack: ["Spring Boot", "AWS EKS", "PostgreSQL", "React Native", "Next.js"],
  },
  {
    slug: "seller-bank-account-verification",
    client: "amazon",
    title: "Bank account verification for legacy sellers at Amazon",
    type: "Founders",
    tier: "founders",
    engagement: "Kaustumbh, as a software engineer",
    results: [{ line: "Verification at scale", figure: { value: "5,000+", caption: "accounts verified a week" } }],
    built: "A verification backend and a seller upload screen",
    problem: "Legacy sellers needed a way to verify bank accounts already on file.",
    does: "A backend for verification, plus a screen for sellers to upload bank and ID documents.",
    solved: "Built on Java and Guice, running on AWS.",
    stack: ["Java", "Guice", "AWS", "EKS", "React", "TypeScript"],
  },
  {
    slug: "gps-map-matching-cab-fares",
    client: "sixt",
    title: "GPS map matching for accurate cab fares at Sixt",
    type: "Founders",
    tier: "founders",
    engagement: "Kaustumbh, as a software engineer",
    results: [{ line: "Trip distance and fare that match the road actually driven" }],
    built: "Map matching for trips, and car rental features",
    problem: "Noisy GPS pings made trip distances and fares come out wrong.",
    does: "Map matching snaps GPS pings to the road, so distance and fare are right.",
    solved:
      "A Hidden Markov Model for map matching, plus car rental features with caching to cut database calls.",
    stack: ["Java", "Spring Boot", "React"],
  },
  {
    slug: "genome-data-explorer",
    client: "genomics-lab",
    title: "Genome data explorer for a research lab",
    type: "Founders",
    tier: "founders",
    engagement: "Umang, as a student and then on staff",
    results: [{ line: "Results searched in a browser instead of raw files" }],
    built: "A searchable web app for the lab's results",
    problem:
      "The lab mapped thousands of overlooked genetic sequences across five species, but the results sat in very large files that other researchers could not easily search.",
    does:
      "A web app lets researchers search and filter the results and open a detail page with each prediction in a genome browser, next to charts and 3D models.",
    solved:
      "Umang moved the raw files into a structured database and built the search, charts and genome browser on top, with cluster scripts for the heavy processing.",
    stack: ["Django", "React", "MySQL", "AWS", "IGV genome browser"],
  },
];
