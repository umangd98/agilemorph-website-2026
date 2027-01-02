/**
 * Clients. To keep a client anonymous, leave out `name` and `logo`: the site then
 * shows the description instead. Results stay without figures until the client has
 * confirmed them.
 */

export type ClientLogo = {
  src: string;
  width: number;
  height: number;
  /** Height on the page in px, tuned by eye so the logos look the same size. */
  display: number;
};

export type Client = {
  /** What the client is. Stands in for the name until they're cleared to be named. */
  description: string;
  name?: string;
  logo?: ClientLogo;
};

export const CLIENTS = {
  "industrial-directory": {
    description: "An industrial directory",
    name: "MacRAE'S Blue Book",
    logo: { src: "/logos/clients/macraes-blue-book.png", width: 166, height: 52, display: 38 },
  },
  "business-data": {
    description: "A business data company",
    name: "Scott's Directories",
    logo: { src: "/logos/clients/scotts-directories.png", width: 640, height: 195, display: 38 },
  },
  "customs-logistics": {
    description: "A customs and logistics group",
    name: "Joffroy",
    logo: { src: "/logos/clients/joffroy.png", width: 607, height: 160, display: 36 },
  },
  "ai-coaching": {
    description: "An AI relationship-coaching platform",
    name: "Deeply",
    logo: { src: "/logos/clients/deeply.png", width: 172, height: 51, display: 38 },
  },
  "watch-marketplace": {
    description: "A pre-owned luxury watch marketplace",
    name: "Chronoseconds",
    logo: { src: "/logos/clients/chronoseconds.png", width: 640, height: 50, display: 17 },
  },
  "restaurant-group": {
    description: "A restaurant group",
    name: "Tao Asian Kitchen",
    logo: { src: "/logos/clients/tao-asian-kitchen.png", width: 134, height: 65, display: 46 },
  },
  "marketing-agency": {
    description: "A B2B marketing agency",
    name: "Owen Media Partners",
    logo: { src: "/logos/clients/owen-media-partners.png", width: 295, height: 112, display: 46 },
  },
  contractor: {
    description: "A New York City gas piping contractor",
    name: "HBNY Plumbing & Heating",
    logo: { src: "/logos/clients/hbny.png", width: 640, height: 162, display: 42 },
  },
  "watch-dealer": {
    description: "A luxury watch dealer",
    name: "Kodak Watch",
  },
  "agro-processing": {
    description: "A listed agro-processing company",
    name: "Pajson Agro",
    logo: { src: "/logos/clients/pajson-agro.png", width: 297, height: 129, display: 50 },
  },
  transformers: {
    description: "A power transformer manufacturer",
    name: "IMP Powers",
    logo: { src: "/logos/clients/imp-powers.png", width: 640, height: 209, display: 44 },
  },
  nonprofit: {
    description: "A nonprofit for child and family wellbeing",
    name: "Vital Village Networks",
    logo: { src: "/logos/clients/vital-village-networks.png", width: 640, height: 215, display: 50 },
  },
  "pet-portraits": {
    description: "A custom pet portrait brand",
    name: "Bondel",
    logo: { src: "/logos/clients/bondel.png", width: 480, height: 204, display: 50 },
  },
  "contact-center": {
    description: "A contact centre company",
    name: "One Contact Center",
    logo: { src: "/logos/clients/one-contact-center.png", width: 342, height: 70, display: 32 },
  },
  claims: {
    description: "A public adjusting firm",
    name: "United Claims Specialists",
    logo: { src: "/logos/clients/united-claims-specialists.png", width: 640, height: 60, display: 22 },
  },
  "fabric-brand": {
    description: "A fabric and textile brand",
    name: "August Ellery",
  },
  reseller: {
    description: "A luxury goods reseller",
    name: "WGS Trading",
  },
  landscaper: {
    description: "A landscaping and snow removal company",
    name: "Peak Landscaping & Snow Removal",
  },
  "wealth-management": {
    description: "A wealth management firm",
    name: "Foxx Invest",
  },
  infrastructure: {
    description: "An infrastructure and mining company",
    name: "SMS Limited",
    logo: { src: "/logos/clients/sms-limited.png", width: 61, height: 89, display: 52 },
  },
  "real-estate": {
    description: "A luxury real estate team",
    name: "Naples Concierge Group",
  },
  "phone-qualification": {
    description: "A company that qualifies callers by phone",
  },
  "b2b-services": {
    description: "A B2B services firm",
  },
  "b2b-sales": {
    description: "A B2B sales team",
  },
  "media-company": {
    description: "A media company that runs YouTube channels",
    name: "Flipmedia",
  },
  "seo-agency": {
    description: "An SEO and web design agency",
  },
  "forest-restoration": {
    description: "A forest restoration company",
    name: "Three Trees",
  },
  author: {
    description: "A counsellor and author",
    name: "Serena Holmes",
  },
  "events-team": {
    description: "A B2B events and sponsorship team",
  },
  bpo: {
    description: "An outsourcing company",
    name: "DhanInfo",
    logo: { src: "/logos/clients/dhaninfo.png", width: 640, height: 175, display: 42 },
  },
  "property-adjuster": {
    description: "A public adjusting firm for commercial property",
    name: "Continental Adjusters",
    logo: { src: "/logos/clients/continental-adjusters.png", width: 640, height: 144, display: 42 },
  },
  "luxury-travel": {
    description: "A luxury travel and lifestyle concierge",
    name: "Sienna Charles",
  },
  "growth-agency": {
    description: "A marketing agency",
    name: "BluMedia Marketing",
    logo: { src: "/logos/clients/blumedia-marketing.png", width: 600, height: 201, display: 46 },
  },
  resort: {
    description: "A luxury wildlife resort",
    name: "Tathastu Resorts",
    logo: { src: "/logos/clients/tathastu-resorts.png", width: 471, height: 240, display: 52 },
  },
  "membership-business": {
    description: "A membership business",
  },
  "sand-mining": {
    description: "A sand mining company",
    name: "Kamalnayan",
  },
  "home-services": {
    description: "Home-services contractors",
  },
  "events-subscriptions": {
    description: "An events and subscriptions company",
    name: "Punchbowl",
    logo: { src: "/logos/clients/punchbowl.png", width: 640, height: 135, display: 32 },
  },
  "pharmacy-startup": {
    description: "A YC-backed pharmacy AI startup",
    name: "Wattson Health",
    logo: { src: "/logos/clients/wattson-health.png", width: 229, height: 54, display: 30 },
  },
  credentialing: {
    description: "A healthcare credentialing platform",
    name: "CertifyOS",
    logo: { src: "/logos/clients/certifyos.png", width: 640, height: 130, display: 30 },
  },
  "app-builder": {
    description: "An AI venture studio",
    name: "Nurture Labs",
    logo: { src: "/logos/clients/nurture-labs.png", width: 640, height: 179, display: 44 },
  },
  insurer: {
    description: "A global insurer",
    name: "Prudential",
    logo: { src: "/logos/clients/prudential.png", width: 640, height: 108, display: 30 },
  },
  "textile-software": {
    description: "A textile manufacturing software company",
    name: "Thimblerr",
    logo: { src: "/logos/clients/thimblerr.png", width: 618, height: 125, display: 32 },
  },
  hospitality: {
    description: "A hospitality company",
    name: "Hyatus Living",
    logo: { src: "/logos/clients/hyatus-living.png", width: 640, height: 191, display: 42 },
  },
  "crypto-app": {
    description: "A crypto investing app",
    name: "Quido",
    logo: { src: "/logos/clients/quido.png", width: 507, height: 167, display: 34 },
  },
  amazon: {
    description: "Seller registration at Amazon",
    name: "Amazon",
    logo: { src: "/logos/clients/amazon.png", width: 603, height: 182, display: 34 },
  },
  sixt: {
    description: "Research and development at Sixt",
    name: "Sixt",
    logo: { src: "/logos/clients/sixt.png", width: 400, height: 228, display: 42 },
  },
  "genomics-lab": {
    description: "A genomics lab at a US medical school",
    name: "Northwestern Feinberg School of Medicine",
    logo: { src: "/logos/clients/northwestern-feinberg.png", width: 640, height: 90, display: 34 },
  },
} satisfies Record<string, Client>;

export type ClientId = keyof typeof CLIENTS;

export const getClient = (id: ClientId): Client => CLIENTS[id];

/** The name if the client is cleared to be named, otherwise the description. */
export const clientLabel = (id: ClientId) => getClient(id).name ?? getClient(id).description;

/** Cards on the homepage logo wall. `figure` is for a result the client has confirmed. */
export type WallCard = {
  name: string;
  logo: ClientLogo;
  /** The case study the card opens. */
  slug: string;
  figure?: { value: string; caption: string };
  line: string;
};

const wallCard = (id: ClientId, slug: string, line: string): WallCard[] => {
  const { name, logo } = getClient(id);
  return name && logo ? [{ name, logo, slug, line }] : [];
};

export const LOGO_WALL: WallCard[] = [
  ...wallCard("industrial-directory", "industrial-directory-plain-language-search", "A directory buyers can search in plain words."),
  ...wallCard("customs-logistics", "freight-quote-intake-agent", "Quote requests read, logged and answered."),
  ...wallCard("business-data", "company-search-data-enrichment", "Company search built on cleaned data."),
  ...wallCard("agro-processing", "manufacturer-africa-factory-floor", "Factory and sales records in real time."),
  ...wallCard("ai-coaching", "ai-engineering-agents-in-slack", "AI agents that code, test and debug from Slack."),
  ...wallCard("contractor", "nyc-contractor-referral-rewards", "Referral rewards the owner approves."),
  ...wallCard("marketing-agency", "marketing-agency-content-system", "Content with a memory for every client."),
  ...wallCard("watch-marketplace", "luxury-watch-marketplace-ai-sales-agent", "A storefront, CRM and AI sales agents."),
  ...wallCard("restaurant-group", "restaurant-group-stock-control", "Stock control from store to kitchen."),
  ...wallCard("transformers", "transformer-maker-project-news", "Daily project news, filtered for sales."),
  ...wallCard("nonprofit", "nonprofit-registration-waitlists", "Sign-ups and waitlists that run themselves."),
  ...wallCard("pet-portraits", "pet-portrait-order-tracking", "Every order on one board."),
];

/** Fewer logos than this look thin, so the homepage leaves the wall out. */
export const LOGO_WALL_MIN = 6;
