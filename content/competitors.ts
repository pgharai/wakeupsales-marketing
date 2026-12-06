// Competitor pages for solo businesses and teams of up to three people.
//
// Rules for this file (keep them when you add entries):
// - Every price or plan fact has a source URL and a checked date. Vendor pages beat third-party guides.
// - If a fact is not verified, write "To verify" in the cell. Never guess a number.
// - Describe competitors fairly. Include a "when they are the better choice" section on every page.
// - Pipedrive, Salesforce and other sales-team CRMs are not on this list on purpose. Our buyer is one person or a team of up to three.

export type CompareCell = { value: string; status: "yes" | "no" | "partial" | "verify" };

export type Competitor = {
  slug: string;
  name: string;
  website: string;
  pricingUrl: string;
  summary: string; // one neutral sentence on what the product is
  betterChoiceWhen: string[]; // honest cases where the competitor wins
  wakeUpCellsWinsWhen: string[]; // where a solo operator is better served by us
  pricing: { checkedOn: string; facts: string[]; source: string };
  table: { row: string; us: CompareCell; them: CompareCell }[];
};

const CHECKED = "2026-12-06";

export const COMPETITORS: Competitor[] = [
  {
    slug: "hubspot",
    name: "HubSpot CRM",
    website: "https://www.hubspot.com/products/crm",
    pricingUrl: "https://www.hubspot.com/pricing/crm",
    summary: "HubSpot CRM is a free contact and deal tool from a large sales and marketing suite, with paid Starter plans per seat.",
    betterChoiceWhen: [
      "You want a free CRM for up to two users and 1,000 contacts, and you may add marketing tools later.",
      "You expect to grow into a team and want the same tool to scale with you.",
      "You want to connect email, forms and marketing campaigns to your contacts.",
    ],
    wakeUpCellsWinsWhen: [
      "You want one pipeline and a short list of next steps, without setting up a suite.",
      "You want a free plan built for one person, with no seat count to think about.",
      "You want an AI assistant to read and update your deals through MCP on Pro.",
    ],
    pricing: {
      checkedOn: CHECKED,
      facts: [
        "Free: $0, for up to 2 users and 1,000 contacts.",
        "Starter: listed from $7 per seat per month with annual payment, normally $20 per seat per month. Check the live page for current terms.",
      ],
      source: "https://www.hubspot.com/pricing/crm",
    },
    table: [
      { row: "Built for", us: { value: "One person, or a team of up to three", status: "yes" }, them: { value: "Teams of any size, across sales and marketing", status: "partial" } },
      { row: "Free plan", us: { value: "1 pipeline, up to 100 open deals", status: "yes" }, them: { value: "Up to 2 users, 1,000 contacts", status: "yes" } },
      { row: "Paid plan for one person", us: { value: "$9/mo Solo or $19/mo Pro, billed monthly", status: "yes" }, them: { value: "Starter, per seat, from $7 to $20/mo", status: "partial" } },
      { row: "Next step on every deal", us: { value: "Yes, with an overdue list each day", status: "yes" }, them: { value: "Tasks and workflows, set up by you", status: "partial" } },
      { row: "AI assistant access (MCP)", us: { value: "Yes, on Pro", status: "yes" }, them: { value: "To verify", status: "verify" } },
    ],
  },
  {
    slug: "bigin",
    name: "Bigin by Zoho CRM",
    website: "https://www.bigin.com",
    pricingUrl: "https://www.bigin.com/pricing.html",
    summary: "Bigin is a small-business CRM from Zoho with a free single-user plan and paid plans priced per user.",
    betterChoiceWhen: [
      "You want a free single-user CRM with a record limit and a simple pipeline.",
      "You already use other Zoho apps and want Bigin to connect to them.",
      "You want to pay per user as your team grows past one or two people.",
    ],
    wakeUpCellsWinsWhen: [
      "You want the free plan to have no record cap that stops your pipeline.",
      "You want a next-step list and a weekly review without setting up a workflow.",
      "You want an AI assistant to read and update your deals through MCP on Pro.",
    ],
    pricing: {
      checkedOn: CHECKED,
      facts: [
        "Free: $0 for a single user and 500 records.",
        "Express: $9 per user per month billed monthly, or $7 per user per month billed yearly.",
        "Premier: $15 per user per month billed monthly, or $12 billed yearly. Bigin 360: $21 monthly, or $18 billed yearly.",
      ],
      source: "https://www.bigin.com/pricing.html",
    },
    table: [
      { row: "Built for", us: { value: "One person, or a team of up to three", status: "yes" }, them: { value: "Small businesses, per user", status: "partial" } },
      { row: "Free plan", us: { value: "1 pipeline, up to 100 open deals", status: "yes" }, them: { value: "1 user, 500 records", status: "yes" } },
      { row: "Paid plan for one person", us: { value: "$9/mo Solo or $19/mo Pro, billed monthly", status: "yes" }, them: { value: "Express from $9/mo per user, monthly", status: "partial" } },
      { row: "Next step on every deal", us: { value: "Yes, with an overdue list each day", status: "yes" }, them: { value: "To verify", status: "verify" } },
      { row: "AI assistant access (MCP)", us: { value: "Yes, on Pro", status: "yes" }, them: { value: "To verify", status: "verify" } },
    ],
  },
  {
    slug: "folk",
    name: "Folk",
    website: "https://www.folk.app",
    pricingUrl: "https://www.folk.app/pricing",
    summary: "Folk is a relationship-focused CRM with a contact-first view, priced per user, with a 14-day free trial and no free plan listed.",
    betterChoiceWhen: [
      "Your work depends on keeping track of many contacts and the people around them.",
      "You want a contact-first view with groups and relationship notes.",
      "You are happy to pay per user and have a free trial to test it first.",
    ],
    wakeUpCellsWinsWhen: [
      "You want a free plan to start on, with no trial clock.",
      "You want a pipeline of deals with a next step on each one, not a contact-first view.",
      "You want an AI assistant to read and update your deals through MCP on Pro.",
    ],
    pricing: {
      checkedOn: CHECKED,
      facts: [
        "Standard: $24 per user per month, shown with annual billing. Premium: $48. Enterprise: $80 with annual billing only.",
        "Every plan starts with a 14-day free trial. No free plan is listed on the page.",
      ],
      source: "https://www.folk.app/pricing",
    },
    table: [
      { row: "Built for", us: { value: "One person, or a team of up to three", status: "yes" }, them: { value: "Relationship-led teams and individuals", status: "partial" } },
      { row: "Free plan", us: { value: "1 pipeline, up to 100 open deals", status: "yes" }, them: { value: "No free plan, 14-day trial", status: "no" } },
      { row: "Paid plan for one person", us: { value: "$9/mo Solo or $19/mo Pro, billed monthly", status: "yes" }, them: { value: "Standard from $24 per user per month, annual", status: "partial" } },
      { row: "Next step on every deal", us: { value: "Yes, with an overdue list each day", status: "yes" }, them: { value: "To verify", status: "verify" } },
      { row: "AI assistant access (MCP)", us: { value: "Yes, on Pro", status: "yes" }, them: { value: "To verify", status: "verify" } },
    ],
  },
  {
    slug: "notion",
    name: "Notion",
    website: "https://www.notion.com",
    pricingUrl: "https://www.notion.com/pricing",
    summary: "Notion is a workspace for notes, docs and databases. People build a CRM in it with templates, so it is not a dedicated CRM.",
    betterChoiceWhen: [
      "Your notes, docs and client files already live in Notion, and you want the deals there too.",
      "You enjoy building and tuning your own database.",
      "You want a free workspace to start on, with a small block limit.",
    ],
    wakeUpCellsWinsWhen: [
      "You want a CRM that already has stages, a next step on each deal and a weekly review.",
      "You do not want to design a database before your first deal.",
      "You want an AI assistant to read and update your deals through MCP on Pro.",
    ],
    pricing: {
      checkedOn: CHECKED,
      facts: [
        "Free: $0 with a limited number of blocks.",
        "Plus: $10 per seat per month. Business: $20 per seat per month, labeled recommended. Yearly billing is offered at a discount.",
      ],
      source: "https://www.notion.com/pricing",
    },
    table: [
      { row: "Built for", us: { value: "A CRM for one person, or a team of up to three", status: "yes" }, them: { value: "Notes, docs and databases for any team", status: "partial" } },
      { row: "Free plan", us: { value: "1 pipeline, up to 100 open deals", status: "yes" }, them: { value: "Free, with limited blocks", status: "partial" } },
      { row: "Paid plan for one person", us: { value: "$9/mo Solo or $19/mo Pro, billed monthly", status: "yes" }, them: { value: "Plus from $10 per seat per month", status: "partial" } },
      { row: "Next step on every deal", us: { value: "Yes, with an overdue list each day", status: "yes" }, them: { value: "Built by you with a database template", status: "partial" } },
      { row: "AI assistant access (MCP)", us: { value: "Yes, on Pro", status: "yes" }, them: { value: "To verify", status: "verify" } },
    ],
  },
  {
    slug: "airtable",
    name: "Airtable",
    website: "https://airtable.com",
    pricingUrl: "https://airtable.com/pricing",
    summary: "Airtable is a database that looks like a spreadsheet. People build a CRM in it with templates, so it is not a dedicated CRM.",
    betterChoiceWhen: [
      "Your business has linked data across several tables, such as clients, projects and invoices.",
      "You want to build custom tools and forms on top of your records.",
      "You already use Airtable for other work and want the CRM in the same place.",
    ],
    wakeUpCellsWinsWhen: [
      "You want one pipeline and a next step on each deal, without building a base.",
      "You want a weekly review that is already part of the product.",
      "You want an AI assistant to read and update your deals through MCP on Pro.",
    ],
    pricing: {
      checkedOn: CHECKED,
      facts: [
        "Free: available at no cost. The page does not state the record or base limits.",
        "Team: $20 per user per month, billed annually. Business: $45 per user per month, billed annually. Monthly prices are not stated on the page.",
      ],
      source: "https://airtable.com/pricing",
    },
    table: [
      { row: "Built for", us: { value: "One person, or a team of up to three", status: "yes" }, them: { value: "Teams that build custom databases", status: "partial" } },
      { row: "Free plan", us: { value: "1 pipeline, up to 100 open deals", status: "yes" }, them: { value: "Free, limits to verify on the page", status: "verify" } },
      { row: "Paid plan for one person", us: { value: "$9/mo Solo or $19/mo Pro, billed monthly", status: "yes" }, them: { value: "Team from $20 per user per month, annual", status: "partial" } },
      { row: "Next step on every deal", us: { value: "Yes, with an overdue list each day", status: "yes" }, them: { value: "Built by you with views and automations", status: "partial" } },
      { row: "AI assistant access (MCP)", us: { value: "Yes, on Pro", status: "yes" }, them: { value: "To verify", status: "verify" } },
    ],
  },
  {
    slug: "youspot",
    name: "YouSpot",
    website: "https://www.hubspot.com",
    pricingUrl: "https://www.hubspot.com/pricing/crm",
    summary:
      "YouSpot is an AI-native CRM for solo founders, consultants and freelancers, described by posts from HubSpot Next. We have not confirmed an official launch, a release date or pricing.",
    betterChoiceWhen: [
      "You want a CRM that is built around a chat assistant and you use HubSpot already.",
      "You want to see the product in HubSpot's own ecosystem once it is generally available.",
    ],
    wakeUpCellsWinsWhen: [
      "You want a pipeline you can read and use today, with a free plan and no trial clock.",
      "You want an AI assistant that reads and updates your deals through MCP, and you want to see the rules it uses.",
    ],
    pricing: {
      checkedOn: CHECKED,
      facts: ["No pricing has been confirmed. Check HubSpot's announcements before comparing."],
      source: "https://www.hubspot.com/pricing/crm",
    },
    table: [
      { row: "Built for", us: { value: "One person, or a team of up to three", status: "yes" }, them: { value: "Solo founders, consultants and freelancers (per posts)", status: "verify" } },
      { row: "Free plan", us: { value: "1 pipeline, up to 100 open deals", status: "yes" }, them: { value: "To verify", status: "verify" } },
      { row: "Paid plan for one person", us: { value: "$9/mo Solo or $19/mo Pro, billed monthly", status: "yes" }, them: { value: "To verify", status: "verify" } },
      { row: "Next step on every deal", us: { value: "Yes, with an overdue list each day", status: "yes" }, them: { value: "To verify", status: "verify" } },
      { row: "AI assistant access (MCP)", us: { value: "Yes, on Pro", status: "yes" }, them: { value: "Chat-based AI assistant (per posts)", status: "verify" } },
    ],
  },
  {
    slug: "flowlu",
    name: "Flowlu",
    website: "https://www.flowlu.com",
    pricingUrl: "https://www.flowlu.com/pricing/",
    summary: "Flowlu is a business platform that combines CRM, projects and documents, priced per user with a free two-user workspace.",
    betterChoiceWhen: [
      "You want CRM, project management and documents in one tool.",
      "You have a small team of two and want a free workspace for both of you.",
      "You want to pay yearly for the lowest per-user price.",
    ],
    wakeUpCellsWinsWhen: [
      "You want a CRM only, with a pipeline and a next step on each deal.",
      "You want the weekly review and the daily next-step list without setting up projects.",
      "You want an AI assistant to read and update your deals through MCP on Pro.",
    ],
    pricing: {
      checkedOn: CHECKED,
      facts: [
        "Free: $0, described as always free with no expiration, for a two-user workspace.",
        "Essential: $9 per user per month billed yearly ($12 monthly). Advanced: $17 yearly ($22 monthly). Ultimate: $24 yearly ($32 monthly).",
        "The page lists a 7-day trial in its FAQ.",
      ],
      source: "https://www.flowlu.com/pricing/",
    },
    table: [
      { row: "Built for", us: { value: "One person, or a team of up to three", status: "yes" }, them: { value: "Small businesses that run CRM, projects and documents", status: "partial" } },
      { row: "Free plan", us: { value: "1 pipeline, up to 100 open deals", status: "yes" }, them: { value: "Free for two users, no expiration", status: "yes" } },
      { row: "Paid plan for one person", us: { value: "$9/mo Solo or $19/mo Pro, billed monthly", status: "yes" }, them: { value: "Essential from $9 per user per month, yearly", status: "partial" } },
      { row: "Next step on every deal", us: { value: "Yes, with an overdue list each day", status: "yes" }, them: { value: "To verify", status: "verify" } },
      { row: "AI assistant access (MCP)", us: { value: "Yes, on Pro", status: "yes" }, them: { value: "To verify", status: "verify" } },
    ],
  },
  {
    slug: "bigcontacts",
    name: "BigContacts",
    website: "https://www.bigcontacts.com",
    pricingUrl: "https://www.bigcontacts.com/pricing/",
    summary: "BigContacts is a contact and deal CRM priced by the number of contacts, with unlimited users on paid plans.",
    betterChoiceWhen: [
      "You want unlimited users and price by contact count rather than by seat.",
      "You have up to 100 contacts and want a free account for one person.",
      "You want to send email campaigns to your contact list from the CRM.",
    ],
    wakeUpCellsWinsWhen: [
      "You want a pipeline with stages and a next step on each deal, not only a contact list.",
      "You want a free plan with up to 100 open deals, not 100 contacts.",
      "You want an AI assistant to read and update your deals through MCP on Pro.",
    ],
    pricing: {
      checkedOn: CHECKED,
      facts: [
        "Free: $0 for one user, up to 100 contacts.",
        "Business: from $9.99 per 1,000 contacts per month with annual billing, with a minimum of 2,000 contacts and unlimited users. The page shows a promotional price with an end date; check the live page.",
        "Enterprise: for 20,000 or more contacts, on request.",
      ],
      source: "https://www.bigcontacts.com/pricing/",
    },
    table: [
      { row: "Built for", us: { value: "One person, or a team of up to three", status: "yes" }, them: { value: "Teams and individuals who manage contacts", status: "partial" } },
      { row: "Free plan", us: { value: "1 pipeline, up to 100 open deals", status: "yes" }, them: { value: "Free for one user, up to 100 contacts", status: "yes" } },
      { row: "Paid plan for one person", us: { value: "$9/mo Solo or $19/mo Pro, billed monthly", status: "yes" }, them: { value: "Business priced per 1,000 contacts, annual", status: "partial" } },
      { row: "Next step on every deal", us: { value: "Yes, with an overdue list each day", status: "yes" }, them: { value: "To verify", status: "verify" } },
      { row: "AI assistant access (MCP)", us: { value: "Yes, on Pro", status: "yes" }, them: { value: "To verify", status: "verify" } },
    ],
  },
  {
    slug: "larksuite",
    name: "Larksuite",
    website: "https://www.larksuite.com",
    pricingUrl: "https://www.larksuite.com/en_us/pricing",
    summary: "Larksuite is an all-in-one workplace suite with chat, docs, calendar and CRM features, priced per user.",
    betterChoiceWhen: [
      "You want chat, docs, calendar and a CRM in one workplace app.",
      "You work with a team and want shared workspaces.",
    ],
    wakeUpCellsWinsWhen: [
      "You want a CRM only, with one pipeline and a next step on each deal.",
      "You want a plan priced for one person.",
    ],
    pricing: {
      checkedOn: CHECKED,
      facts: ["Pricing could not be read from the page. Check the live pricing page before publishing."],
      source: "https://www.larksuite.com/en_us/pricing",
    },
    table: [
      { row: "Built for", us: { value: "One person, or a team of up to three", status: "yes" }, them: { value: "Teams that run chat, docs and CRM together", status: "partial" } },
      { row: "Free plan", us: { value: "1 pipeline, up to 100 open deals", status: "yes" }, them: { value: "To verify", status: "verify" } },
      { row: "Paid plan for one person", us: { value: "$9/mo Solo or $19/mo Pro, billed monthly", status: "yes" }, them: { value: "To verify", status: "verify" } },
      { row: "Next step on every deal", us: { value: "Yes, with an overdue list each day", status: "yes" }, them: { value: "To verify", status: "verify" } },
      { row: "AI assistant access (MCP)", us: { value: "Yes, on Pro", status: "yes" }, them: { value: "To verify", status: "verify" } },
    ],
  },
];

export function findCompetitor(slug: string): Competitor | undefined {
  return COMPETITORS.find((c) => c.slug === slug);
}
