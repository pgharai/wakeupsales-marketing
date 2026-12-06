// Comparison pages ("Tools compared"). Competitor claims describe what each product is built for.
// Prices come from content/competitors.ts (checked 2026-12-06). Anything not verified says "To verify".
import type { Resource } from "./resources";

export const COMPARE: Resource[] = [
  {
    slug: "notion",
    title: "Notion CRM vs Wakeupsales for a Solo Pipeline",
    description:
      "Compare a Notion CRM with Wakeupsales for one person. See what Notion needs you to build, and when a ready pipeline with next steps fits better.",
    intro:
      "A Notion CRM is a database you design yourself. Notion can hold deals, contacts and notes in one workspace, and many solo operators build one. Wakeupsales starts from the pipeline and the next step, so there is less to design before your first deal.",
    tldr: [
      "Pick Notion if your notes, proposals and client files already live there and you enjoy building databases.",
      "Pick Wakeupsales if you want stages, deal values and a next step on each deal from the first day.",
      "Notion's Plus plan is listed at $10 per seat per month, and Business at $20 per seat per month.",
    ],
    sections: [
      {
        heading: "What Notion is good at",
        paragraphs: [
          "Notion is a workspace for notes, documents and databases. If your client notes, proposals and project plans already live there, a deal board next to them keeps everything in one tool. You can change the fields, views and layout whenever your work changes.",
          "The same flexibility is the main reason people choose it. A Notion CRM can look exactly like your business, with the columns you want and nothing you do not.",
        ],
        bullets: [
          "Documents, wikis and databases in one place",
          "Board, table and calendar views of the same data",
          "Fields you can rename, reorder and add as your work changes",
        ],
      },
      {
        heading: "Where a solo pipeline needs more work in Notion",
        paragraphs: [
          "A database that works as a CRM needs a stage property, a deal value, a last-contact date and a next-step date. You also decide what counts as overdue and where you see it each morning. Most people build that once, then spend time keeping it in shape.",
          "Notion gives you the building blocks. The rules that make a pipeline useful, such as what a stage means and when a deal counts as stale, are still yours to write down and keep.",
        ],
        bullets: [
          "You design the stages, fields and formulas yourself",
          "You build the view of overdue next steps yourself",
          "Your weekly review is a page you write and fill in each week",
        ],
      },
      {
        heading: "How the setup compares for one person",
        paragraphs: [
          "Take a solo consultant who wants four stages, a value on each deal, and a list of what is due today. In Notion, she creates the database, adds the stage property, adds a date field for the next step, and builds a filtered view for the day. Each of those steps is simple. Together they are a small project.",
          "In Wakeupsales the pipeline and the next step exist from the first login. She adds deals, sets the stage and writes the next step. The daily list shows what is overdue. She still writes her own stage rules, because those rules come from her work, not from the tool.",
        ],
      },
      {
        heading: "Pricing you can compare",
        paragraphs: [
          "Notion lists a free plan with a limited number of blocks, Plus at $10 per seat per month and Business at $20 per seat per month. Yearly billing is offered at a discount. These figures are from Notion's pricing page, checked on 2026-12-06.",
          "Wakeupsales has a free plan with one pipeline and up to 100 open deals, with no trial clock. The Solo plan is $9 per month and the Pro plan is $19 per month, billed monthly. Check the [pricing page](/pricing/) for what each plan includes.",
        ],
      },
      {
        heading: "Choose Notion when",
        bullets: [
          "Your notes and client documents already live in Notion, and you want the deals there too",
          "You enjoy designing and tuning your own database, and you have the time to keep it up",
          "You need a flexible workspace for more than sales",
        ],
      },
      {
        heading: "Choose Wakeupsales when",
        bullets: [
          "You want stages, deal values and a next step on every deal from the first day",
          "You want a list of what needs doing today, without building it yourself",
          "You want an AI assistant to read and update your deals through MCP, which is part of Pro",
        ],
      },
      {
        heading: "How to move from Notion",
        paragraphs: [
          "Start by choosing the open deals you want to keep. Closed deals can stay in Notion as an archive. Add each open deal with its stage, value, contact and next step. Ten to thirty open deals is a normal first batch for a solo owner.",
          "Keep Notion for documents after the move. Use the pipeline for every live deal, so you never update the same deal in two places. If you need a copy of your deals later, the CSV export is available on the Solo and Pro plans.",
        ],
      },
    ],
  },
  {
    slug: "airtable",
    title: "Airtable CRM vs Wakeupsales for a Solo Pipeline",
    description:
      "Compare an Airtable CRM with Wakeupsales for one person. See what a base needs, and when a ready pipeline with next steps is the simpler choice.",
    intro:
      "An Airtable CRM is a base of linked tables that you shape into a sales pipeline. Airtable is strong for linked data, forms and custom views. For a one-person pipeline you may only need one table, and Wakeupsales is built around that table.",
    tldr: [
      "Pick Airtable if your work has many linked tables, such as clients, projects and invoices.",
      "Pick Wakeupsales if one pipeline and one list of next steps cover what you need.",
      "Airtable's Team plan is listed at $20 per user per month, billed annually. Monthly prices are not stated on the page.",
    ],
    sections: [
      {
        heading: "What Airtable is good at",
        paragraphs: [
          "Airtable is strong when your data has several linked parts. Clients link to projects, projects link to invoices, and each part has its own view. Forms can add records to the base, and views let you see the same records in different ways.",
          "That structure is useful for a business that tracks more than deals. A coach with programs, clients and payments, for example, can keep all three linked in one base.",
        ],
        bullets: [
          "Linked tables for clients, projects and invoices",
          "Forms that feed new records into the base",
          "Many views of the same records, for different jobs",
        ],
      },
      {
        heading: "Where a solo pipeline needs more work in Airtable",
        paragraphs: [
          "A base can grow past what one person needs. Each new table, view and automation is something to maintain. A deal board with a next step on each card is possible, but you assemble the stages, the views and the reminders yourself.",
          "The more tables you add, the more places a deal can drift out of date. Keep the deal as the single record for the work, and link other tables to it only when you need the link.",
        ],
        bullets: [
          "You design the tables, views and automations",
          "A board view and a next-step view are separate setup steps",
          "Each automation you add is one more thing to check",
        ],
      },
      {
        heading: "How the setup compares for one person",
        paragraphs: [
          "Take a freelance writer with twelve open deals. In Airtable she creates a deals table, a contacts table, a stage field, a value field and a next-step date field. She then builds a board view grouped by stage and a filtered view for due tasks. That is a sound setup, and it stays yours to maintain.",
          "In Wakeupsales she adds the same twelve deals, sets the stage and writes the next step. The daily list shows what is overdue, and the weekly review covers stale deals. She does not design the structure, because the structure is the product.",
        ],
      },
      {
        heading: "Pricing you can compare",
        paragraphs: [
          "Airtable's pricing page lists a free plan, with the record and base limits not stated on the page, so we have not confirmed them. Team is listed at $20 per user per month billed annually, and Business at $45 per user per month billed annually. Monthly prices are not stated on the page. Figures are from Airtable's pricing page, checked on 2026-12-06.",
          "Wakeupsales has a free plan with one pipeline and up to 100 open deals. The Solo plan is $9 per month and the Pro plan is $19 per month, billed monthly. Compare the plans on the [pricing page](/pricing/) before you decide.",
        ],
      },
      {
        heading: "Choose Airtable when",
        bullets: [
          "Your business has linked data across several tables, not just deals",
          "You want to build custom tools and forms on top of your records",
          "You already run other work in a base and want the CRM in the same place",
        ],
      },
      {
        heading: "Choose Wakeupsales when",
        bullets: [
          "One pipeline and one list of next steps cover what you need",
          "You would rather use a CRM than design one",
          "You want the weekly review and the daily list without setting up views",
        ],
      },
      {
        heading: "How to move from Airtable",
        paragraphs: [
          "Export the table of open deals from Airtable as a file, then check each row. Keep the columns that matter: name, value, stage, contact and next step. Add the open deals to the pipeline by hand, which takes a little time and makes you review each one.",
          "Leave the base in place for the linked data you still use. The pipeline is the single place to change a live deal after the move.",
        ],
      },
    ],
  },
  {
    slug: "google-sheets",
    title: "Google Sheets CRM vs Wakeupsales for Tracking Deals",
    description:
      "Compare a Google Sheets CRM with a pipeline app for one person. See what a sheet does well, and where a board with next steps saves time.",
    intro:
      "A Google Sheets CRM is a sheet with one row per deal. It is free, flexible and easy to share, and it works well for totals and forecasts. It stops being useful when you need to see which deals sit in which stage, or which ones have waited too long.",
    tldr: [
      "Keep a sheet for totals, forecasts and one-off analysis.",
      "Use a pipeline for live deals, stages and the list of next steps due today.",
      "Wakeupsales has a free plan with one pipeline and up to 100 open deals.",
    ],
    sections: [
      {
        heading: "What a spreadsheet is good at",
        paragraphs: [
          "A sheet is the right tool for totals, forecasts and one-off analysis. You can filter, sort and chart anything. It costs nothing to start and needs no new login.",
          "For a handful of deals, a sheet is often enough. The problem appears when the list grows and the checking becomes a job you forget to do.",
        ],
        bullets: [
          "Totals, averages and forecasts with formulas",
          "Any column you need, with any format",
          "Free to start, and easy to share as a file",
        ],
      },
      {
        heading: "Where a sheet gets in the way",
        paragraphs: [
          "A sheet does not move a deal from one stage to the next. It does not tell you that a deal has been in Proposal for three weeks. Each row has to be checked by hand, and most people stop checking once the list is long.",
          "Two copies of the same data also cause trouble. If a deal lives in the sheet and in a calendar, one of them will go stale. Pick one place for the live status.",
        ],
        bullets: [
          "No board where you move a deal to its next stage",
          "No list of overdue next steps each morning",
          "Rows go stale without anyone noticing",
        ],
      },
      {
        heading: "A worked check for one week",
        paragraphs: [
          "Try this for one week. Count how many open deals have a next step with a date. Then count how many of those dates have passed. In a sheet, you find that answer by reading every row. In a pipeline, the daily list shows it without any work.",
          "If the count of overdue dates is zero in a sheet after a week of checks, the sheet is working for you. If the count is above zero, the list needs a daily view.",
        ],
      },
      {
        heading: "Pricing you can compare",
        paragraphs: [
          "Google Sheets is free for personal use. Wakeupsales has a free plan with one pipeline and up to 100 open deals, with no trial clock. The Solo plan is $9 per month and the Pro plan is $19 per month, billed monthly. Check the [pricing page](/pricing/) for the full list of what each plan includes.",
        ],
      },
      {
        heading: "Choose a spreadsheet when",
        bullets: [
          "You have a handful of deals and mostly want totals",
          "Your numbers feed a report you already build in a sheet",
          "You want to keep a long history of past deals as an archive",
        ],
      },
      {
        heading: "Choose Wakeupsales when",
        bullets: [
          "You want to see every deal by stage and move it along",
          "You want the next step on each deal and a list of what is due today",
          "You want a CSV export of your deals for the sheet, when you need the numbers",
        ],
      },
      {
        heading: "How to keep the sheet and the pipeline together",
        paragraphs: [
          "Use the pipeline for every live deal. Export the deals to a sheet when you need totals, a report or a backup. The export is available on the Solo and Pro plans, so you are never locked in.",
          "A simple rule works well: the pipeline is where you change a deal, and the sheet is where you read the numbers. Never edit a live deal in both places.",
        ],
      },
    ],
  },
  {
    slug: "trello",
    title: "Trello CRM vs Wakeupsales for a Sales Pipeline",
    description:
      "Compare a Trello CRM with Wakeupsales for a sales pipeline. See what Trello cards hold, and what a deal needs beyond a card and a list.",
    intro:
      "A Trello CRM is a board of cards in lists, with one card for each deal. Trello is simple, quick to set up and good for almost any task. A sales pipeline needs a few more things on each card: a value, a contact and a date for the next step.",
    tldr: [
      "Pick Trello if your work is a list of tasks, or a project you share with others.",
      "Pick Wakeupsales if each card is a deal with a value, a contact and a next step.",
      "Check Trello's current plans on its pricing page. We have not verified its plan prices here. To verify.",
    ],
    sections: [
      {
        heading: "What Trello is good at",
        paragraphs: [
          "Trello suits work that moves through steps: content calendars, small projects and lists of things to do. Cards are easy to drag and easy to read, and a new board takes minutes to start.",
          "For a shared project with one or two other people, a Trello board is a clear and friendly place to work.",
        ],
        bullets: [
          "Very quick to set up",
          "Cards with checklists and attachments",
          "Simple to share with a small group",
        ],
      },
      {
        heading: "Where a sales pipeline needs more in Trello",
        paragraphs: [
          "A deal card needs a value to add up the pipeline, a contact to call, and a next-step date to know what is due. Trello can hold these as card details, but the totals per stage and the view of overdue dates take more setup than a deal-first tool.",
          "Contact records and the history of each deal are separate work. You decide where the call notes live, and you keep them there.",
        ],
        bullets: [
          "Totals per stage depend on the add-ons you choose or a manual count",
          "Contact records and activity history are separate work",
          "A weekly review is not part of the board by default",
        ],
      },
      {
        heading: "How the setup compares for one person",
        paragraphs: [
          "A solo designer with a board of inquiries can work well in Trello. Each card is a lead, and the lists are the stages. The gap appears when she wants the value of the open pipeline and the list of next steps due this week.",
          "In Wakeupsales, each deal already has a value, a contact, stages and a next step. The daily list shows the overdue ones first. The weekly review page shows stale deals.",
        ],
      },
      {
        heading: "Pricing you can compare",
        paragraphs: [
          "We have not checked Trello's plan prices for this page, so we do not state them. Check the current plans on Trello's own pricing page before you compare costs. To verify.",
          "Wakeupsales has a free plan with one pipeline and up to 100 open deals. The Solo plan is $9 per month and the Pro plan is $19 per month, billed monthly. See the [pricing page](/pricing/).",
        ],
      },
      {
        heading: "Choose Trello when",
        bullets: [
          "Your work is a list of tasks and not a set of deals",
          "You want a board for a project you share with others",
          "You already run your team's tasks in Trello and want the sales work there too",
        ],
      },
      {
        heading: "Choose Wakeupsales when",
        bullets: [
          "Each card is a deal with a value, a contact and a next step",
          "You want the pipeline total and the weekly review without setup",
          "You want an AI assistant to read and update your deals through MCP, which is part of Pro",
        ],
      },
      {
        heading: "How to move from a Trello board",
        paragraphs: [
          "Start with the cards that are real deals. Move the stage names over as the pipeline stages, and write the value and the next step on each one. Archive the cards that are tasks rather than deals.",
          "Keep the Trello board for project tasks if you still use it. Put every live deal in the pipeline, so the value and the next step stay in one place.",
        ],
      },
    ],
  },
  {
    slug: "monday-com",
    title: "monday.com CRM vs Wakeupsales for Solo Businesses",
    description:
      "Compare monday.com CRM with Wakeupsales for a solo business or a small team. See what a team work platform adds, and what one person needs.",
    intro:
      "A monday.com CRM is a team work platform with boards, automations and dashboards for many people. It is built for teams that share sales work across departments. If you run the business alone, most of that setup is more than you need.",
    tldr: [
      "Pick monday.com if several people share the sales work and you need automations between boards.",
      "Pick Wakeupsales if you are the whole sales team, or a team of up to three, and want one pipeline.",
      "Wakeupsales has a free plan with one pipeline and up to 100 open deals, with no trial clock.",
    ],
    sections: [
      {
        heading: "What monday.com is good at",
        paragraphs: [
          "monday.com works well when several people share boards and each team has its own process. It has automations, dashboards and integrations for teams that already use many tools. A sales board can sit next to delivery and finance boards.",
          "For a team that runs sales, onboarding and billing as separate groups, the connections between boards save real effort.",
        ],
        bullets: [
          "Shared boards for several people or teams",
          "Automations between boards",
          "Dashboards across many projects",
        ],
      },
      {
        heading: "Where it is more than a solo pipeline needs",
        paragraphs: [
          "Most of the setup is for coordinating people. A one-person business needs a pipeline, a next step and a short weekly review. Learning a team platform to get those takes longer than it should.",
          "Many of the features are useful only when there are several people to hand work to. If there is only you, the handoffs are imaginary.",
        ],
        bullets: [
          "Many settings for people you do not have",
          "Boards and automations to set up before the first deal",
          "Dashboards that show more than one person needs",
        ],
      },
      {
        heading: "How the setup compares for one person",
        paragraphs: [
          "Take a solo bookkeeper with fifteen prospects and twelve active clients. In monday.com she sets up a sales board, a client board and the automations between them. That is a good structure for a team, and a long project for one person.",
          "In Wakeupsales she has one pipeline with stages, a next step on each deal and a daily list. Active clients and prospects share the same view, and the weekly review covers what changed.",
        ],
      },
      {
        heading: "Pricing you can compare",
        paragraphs: [
          "monday.com plan prices depend on the plan and the number of seats. We have not verified its current prices for this page, so we do not state them. To verify on monday.com's pricing page before you compare.",
          "Wakeupsales has a free plan with one pipeline and up to 100 open deals. The Solo plan is $9 per month and the Pro plan is $19 per month, billed monthly. See the [pricing page](/pricing/).",
        ],
      },
      {
        heading: "Choose monday.com when",
        bullets: [
          "You have a team, and the sales work is shared across several people",
          "You need automations between sales, delivery and finance boards",
          "You want dashboards for many projects at once",
        ],
      },
      {
        heading: "Choose Wakeupsales when",
        bullets: [
          "You are the whole sales team, or a team of up to three",
          "You want one pipeline you can read in two minutes each morning",
          "You want a weekly review and an AI assistant option on Pro, without a board setup",
        ],
      },
      {
        heading: "How to start with one pipeline",
        paragraphs: [
          "Start with one pipeline and four to six stages. Add your open deals, and write a next step on each one. Use the daily list for two weeks before you add anything else.",
          "If your work grows into a team, you can compare team plans later. Keep the stages the same, so the history stays readable.",
        ],
      },
    ],
  },
];
