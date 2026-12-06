// Extra content for the resource pages (guides, templates, use cases, compare tools).
// Each FAQ answer uses only facts from the app (see the feature pages) or from the resource's own text.
// visual: which drawn mockup sits at the top of the page. "doc" shows a template preview.

export type Visual = "board" | "next" | "assistant" | "search" | "doc";
export type Faq = { q: string; a: string };

export const EXTRAS: Record<string, { visual: Visual; faq: Faq[] }> = {
  // Guides
  "set-up-a-pipeline-for-one-person": {
    visual: "board",
    faq: [
      { q: "How many stages should a pipeline have?", a: "Four to six. Each stage needs a rule that says when a deal enters it, so you can check it." },
      { q: "Can I change the stages later?", a: "Yes. Rename stages, change their colors, or add one in Settings > Pipelines. Existing deals keep their stage." },
      { q: "Do I need a pipeline if I only have a few deals?", a: "Yes, a short one helps. Without a stage and a next step, even a few deals can go quiet." },
    ],
  },
  "follow-up-with-leads-you-forgot": {
    visual: "next",
    faq: [
      { q: "What do I write in a follow-up?", a: "One short message that mentions what they asked about and asks one question they can answer in a line." },
      { q: "What if the lead never replies?", a: "Send one last follow-up, then mark the deal lost, so the list stays honest." },
      { q: "How do I see who needs a follow-up?", a: "The daily list shows overdue next steps and quiet deals first." },
    ],
  },
  "spot-a-stuck-deal": {
    visual: "next",
    faq: [
      { q: "How do I know a deal is stuck?", a: "Compare how long it has sat in its stage with how long your last few deals took. A deal far past your usual time is stuck." },
      { q: "Does a stuck deal always mean no?", a: "No. It often means the next step is missing or the client is waiting for something. A clear question usually shows which." },
      { q: "Where does the app show stale deals?", a: "The weekly review lists open deals with no activity for a set number of days." },
    ],
  },
  "move-from-a-spreadsheet-to-a-crm": {
    visual: "board",
    faq: [
      { q: "Should I move every row from my spreadsheet?", a: "No. Move only the open deals as of one cut-off date. Keep closed deals in the sheet as an archive." },
      { q: "Can I import a CSV file?", a: "Not yet. Add the open deals by hand. Thirty deals take about an hour, and you look at each one once." },
      { q: "How do I get my data back out?", a: "Export every deal from Settings as a CSV file. The export is available on Solo and Pro." },
    ],
  },
  "run-a-weekly-pipeline-review": {
    visual: "next",
    faq: [
      { q: "How long does the review take?", a: "About fifteen minutes with the checklist: clear stale deals, check next steps, count the week, and pick one thing." },
      { q: "Where is the review in the app?", a: "Open Weekly review from the app menu. It opens on the current week." },
      { q: "When should I do it?", a: "Pick a fixed time each week. The same time each week makes it a habit." },
    ],
  },

  // Templates
  "follow-up-email-templates": {
    visual: "doc",
    faq: [
      { q: "Can I send these as they are?", a: "Change the names and details first. A message with a placeholder left in it looks careless." },
      { q: "How long should a follow-up be?", a: "Short. One question gets more replies than a long message." },
      { q: "Do I need an account to use these?", a: "No. Copy the text into your own email." },
    ],
  },
  "pipeline-stages-template": {
    visual: "board",
    faq: [
      { q: "Can I change the stage names?", a: "Yes. Keep the names about what has happened, and edit the rules to match your work." },
      { q: "How many stages should I start with?", a: "Five is a good start for a service business. Add or remove one only after you have used the pipeline for a few weeks." },
      { q: "Where do I set the stages in the app?", a: "Settings > Pipelines, where you rename stages and pick their colors." },
    ],
  },
  "proposal-outline": {
    visual: "doc",
    faq: [
      { q: "How long should a proposal be?", a: "Short enough to read once. Attach extra material as a separate file." },
      { q: "Where should the price go?", a: "After the problem and the steps, so the client sees what they get before they see the number." },
      { q: "Should a proposal end with a next step?", a: "Yes. End with one next step and a date, so the decision has a deadline." },
    ],
  },
  "weekly-review-checklist": {
    visual: "next",
    faq: [
      { q: "Why does the order matter?", a: "Clearing stale deals first keeps the next-step list honest before you plan the week." },
      { q: "What if the week was quiet?", a: "Note it, and make outreach the one thing for next week." },
      { q: "Can I do this in the app?", a: "Yes. The Weekly review page covers the same questions: won and lost deals, stage moves, and stale deals." },
    ],
  },
  "lead-intake-checklist": {
    visual: "doc",
    faq: [
      { q: "Why is the next step the most important field?", a: "A lead with no next step has no reason to move in the list." },
      { q: "What if I do not know the budget?", a: "Leave it blank and note that you have not asked yet." },
      { q: "Which of these fields does the app store?", a: "Each deal has a title, a value, a contact with name, email, phone and company, and tasks for the next step. Anything else goes in the notes." },
    ],
  },

  // Use cases
  "freelance-designers": {
    visual: "board",
    faq: [
      { q: "Is it built for a designer with no sales team?", a: "Yes. It is a pipeline for the owner, with a next step on each inquiry." },
      { q: "Does it track projects?", a: "It tracks deals, contacts, activities and tasks. It is not a project management tool." },
      { q: "What does it cost to start?", a: "The free plan has one pipeline and up to 100 open deals." },
    ],
  },
  consultants: {
    visual: "board",
    faq: [
      { q: "Can I log each meeting?", a: "Yes. Add a meeting to the deal and log an activity after each call." },
      { q: "Does it handle long sales cycles?", a: "Yes. A deal can stay open for months, with a next step on it and a weekly review to catch the ones that go quiet." },
      { q: "Is there a free plan?", a: "Yes. The free plan has one pipeline and up to 100 open deals." },
    ],
  },
  photographers: {
    visual: "next",
    faq: [
      { q: "Can I see the shoot date on a deal?", a: "Put the date in the next step or the notes. Calendar sync is planned for Pro+ but is not available yet." },
      { q: "How do I track quotes that stop after one email?", a: "Set a next step with a date on each quote, so the follow-up shows up in the daily list." },
      { q: "Can I export my bookings?", a: "Yes. Export every deal from Settings as a CSV file on Solo or Pro." },
    ],
  },
  bookkeepers: {
    visual: "next",
    faq: [
      { q: "Can I track renewals?", a: "Set a next step with the review date on each active client, so it appears in the daily list." },
      { q: "Where do I keep the client's software and deadlines?", a: "In the deal notes. The contact record holds the name, email, phone and company." },
      { q: "Is there a free plan?", a: "Yes. The free plan has one pipeline and up to 100 open deals." },
    ],
  },
  coaches: {
    visual: "assistant",
    faq: [
      { q: "Can I track check-ins with active clients?", a: "Set a next step with the session date on each client. Calendar sync is planned for Pro+." },
      { q: "Can an AI assistant read my pipeline?", a: "On Pro, yes. An MCP server lets an assistant that supports MCP read your deals and update them. You can revoke the token at any time." },
      { q: "Is there a free plan?", a: "Yes. The free plan has one pipeline and up to 100 open deals." },
    ],
  },

  // Tools compared
  notion: {
    visual: "board",
    faq: [
      { q: "Is Wakeupsales a replacement for Notion?", a: "Not for notes and documents. Wakeupsales is a pipeline for deals, contacts and next steps." },
      { q: "Can I export my deals if I leave?", a: "Yes. Export every deal from Settings as a CSV file on Solo or Pro." },
      { q: "Does it have an AI assistant?", a: "On Pro, through an MCP server. Any assistant that supports MCP can connect with a token from Settings." },
    ],
  },
  airtable: {
    visual: "board",
    faq: [
      { q: "Do I need to build tables first?", a: "No. The pipeline, next steps and weekly review are already in the app." },
      { q: "Can I change the stages?", a: "Yes. Rename stages and pick their colors in Settings > Pipelines." },
      { q: "Can I export my data?", a: "Yes. Export every deal as a CSV file on Solo or Pro." },
    ],
  },
  "google-sheets": {
    visual: "board",
    faq: [
      { q: "Can I keep my sheet and use Wakeupsales?", a: "Yes. Use the sheet for totals and the app for the live pipeline. Export the app's deals to a sheet when you need the numbers." },
      { q: "Does the app show overdue work?", a: "Yes. The daily list shows overdue next steps and quiet deals first." },
      { q: "Is it free?", a: "The free plan has one pipeline and up to 100 open deals." },
    ],
  },
  trello: {
    visual: "board",
    faq: [
      { q: "Can a deal hold a value and a contact?", a: "Yes. Each deal has a value, a contact with name, email, phone and company, and a next step." },
      { q: "Is there a weekly review?", a: "Yes. It lists won and lost deals, stage moves and stale deals for the week." },
      { q: "Can I export my deals?", a: "Yes. Export every deal as a CSV file on Solo or Pro." },
    ],
  },
  "monday-com": {
    visual: "assistant",
    faq: [
      { q: "Is monday.com built for teams?", a: "Yes. It is built for teams with many boards and automations. Wakeupsales is built for the owner of a solo business or a small team." },
      { q: "Does Wakeupsales have automations?", a: "Not like a team platform. It has a daily next-step list and a weekly review." },
      { q: "Does it connect to an AI assistant?", a: "On Pro, through an MCP server. An assistant that supports MCP can read your deals and update them." },
    ],
  },
};
