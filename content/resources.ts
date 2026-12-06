// Written content for the comparison, use-case, guide and template pages.
// Every product claim here matches what the app does today. Competitor claims describe the product
// category, not prices. Keep it that way unless a source page is checked again.

export type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  template?: string; // copyable text, shown in a block
};

export type Resource = {
  slug: string;
  title: string; // page h1
  description: string; // meta description and index card
  intro: string;
  sections: Section[];
};

export const COMPARE: Resource[] = [
  {
    slug: "notion",
    title: "Notion vs Wakeupsales for a solo pipeline",
    description: "Notion is a flexible workspace. Wakeupsales is a pipeline with the next step already on each deal.",
    intro:
      "Notion can hold a sales pipeline, and many solo operators build one. You make the database, the views and the fields yourself. Wakeupsales starts from the pipeline and the next step, so there is less to design.",
    sections: [
      {
        heading: "What Notion is good at",
        paragraphs: [
          "Notion is a place for notes, documents and databases in one workspace. If your client notes, proposals and project plans already live there, a deal board next to them keeps everything in one tool.",
        ],
        bullets: [
          "Documents, wikis and databases in one place",
          "Board, table and calendar views of the same data",
          "Flexible fields you can rename and reorder",
        ],
      },
      {
        heading: "Where a solo pipeline needs more work in Notion",
        paragraphs: [
          "A database that works as a CRM needs a status property, a value, a last-contact date and a next-step date. You also need to decide what counts as overdue and how to see it each morning. Most people build that once, then spend time maintaining it.",
        ],
        bullets: [
          "You set up the stages, fields and formulas yourself",
          "Overdue next steps are not listed for you by default",
          "Your weekly review is a page you write each week",
        ],
      },
      {
        heading: "Choose Notion when",
        bullets: [
          "Your notes and client documents already live in Notion and you want the deals there too",
          "You enjoy building and tuning your own database",
        ],
      },
      {
        heading: "Choose Wakeupsales when",
        bullets: [
          "You want stages, deal values and a next step on every deal from the first day",
          "You want a list of what needs doing today, without building it",
        ],
      },
    ],
  },
  {
    slug: "airtable",
    title: "Airtable vs Wakeupsales for a solo pipeline",
    description: "Airtable is a builder for custom databases. Wakeupsales is a ready pipeline for a solo business or a small team.",
    intro:
      "Airtable is a database that looks like a spreadsheet. It handles linked tables, forms and custom views well. For a one-person sales pipeline, you may only need one table. Wakeupsales is built around that table.",
    sections: [
      {
        heading: "What Airtable is good at",
        paragraphs: [
          "Airtable is strong when your data has several linked parts: clients, projects, invoices, content. Its views and automations let you shape each part for a different job.",
        ],
        bullets: [
          "Linked tables for clients, projects and invoices",
          "Forms that feed records into the base",
          "Many views of the same records",
        ],
      },
      {
        heading: "Where a solo pipeline needs more work in Airtable",
        paragraphs: [
          "A base can grow past what one person needs. Each new table, view and automation is something to keep working. A deal board with a next step on each card is a few steps away, but you still assemble it.",
        ],
        bullets: [
          "You design the tables, views and automations",
          "A kanban view and a next-step view are separate setup",
        ],
      },
      {
        heading: "Choose Airtable when",
        bullets: [
          "Your business has linked data across several tables, not just deals",
          "You want to build custom tools on top of your records",
        ],
      },
      {
        heading: "Choose Wakeupsales when",
        bullets: [
          "One pipeline and one list of next steps cover what you need",
          "You would rather use the CRM than build one",
        ],
      },
    ],
  },
  {
    slug: "google-sheets",
    title: "Google Sheets vs Wakeupsales for tracking deals",
    description: "A spreadsheet is free and flexible. A pipeline board shows where each deal stands and what to do next.",
    intro:
      "Most solo operators start with a sheet. It is free and everyone can read it. It stops being useful when you need to see which deals are in which stage, or which ones have been waiting too long.",
    sections: [
      {
        heading: "What a spreadsheet is good at",
        paragraphs: [
          "A sheet is the right tool for totals, forecasts and one-off analysis. You can filter, sort and chart anything. It costs nothing and needs no login.",
        ],
        bullets: [
          "Totals, averages and forecasts with formulas",
          "Any column you can think of",
          "Free, and easy to share as a file",
        ],
      },
      {
        heading: "Where a sheet gets in the way",
        paragraphs: [
          "A sheet does not move a deal from one stage to the next. It does not tell you that a deal has been in Proposal for three weeks. Each row has to be checked by hand, and most people stop checking once the list is long.",
        ],
        bullets: [
          "No board where you drag a deal to its next stage",
          "No list of overdue next steps each morning",
          "Easy to let rows go stale without noticing",
        ],
      },
      {
        heading: "Choose a spreadsheet when",
        bullets: [
          "You have a handful of deals and mostly want totals",
          "Your numbers feed a report you already build in a sheet",
        ],
      },
      {
        heading: "Choose Wakeupsales when",
        bullets: [
          "You want to see every deal by stage and drag it along",
          "You want the next step on each deal, and a list of what is due today",
        ],
      },
    ],
  },
  {
    slug: "trello",
    title: "Trello vs Wakeupsales for a sales pipeline",
    description: "Trello moves cards across boards. Wakeupsales keeps deal values, contacts and next steps on the card.",
    intro:
      "Trello is a board of cards in lists. It is simple and quick to set up, and it works for almost any task. A sales pipeline needs a few more things on each card: a value, a contact, and a date for the next step.",
    sections: [
      {
        heading: "What Trello is good at",
        paragraphs: [
          "Trello suits work that moves through steps: content calendars, small projects, a list of things to do. Cards are easy to drag and easy to read.",
        ],
        bullets: [
          "Very quick to set up",
          "Cards with checklists and attachments",
          "Simple to share with one or two people",
        ],
      },
      {
        heading: "Where a sales pipeline needs more in Trello",
        paragraphs: [
          "A deal card needs a value to add up the pipeline, a contact to call, and a next-step date to know what is due. Trello can hold these with fields and power-ups, but you assemble them, and totals are not built in.",
        ],
        bullets: [
          "Deal values and totals per stage are not built in",
          "Contact records and activity history are separate work",
          "A weekly review is not part of the board",
        ],
      },
      {
        heading: "Choose Trello when",
        bullets: [
          "Your work is a list of tasks and not a set of deals",
          "You want a board for a project you share with others",
        ],
      },
      {
        heading: "Choose Wakeupsales when",
        bullets: [
          "Each card is a deal with a value, a contact and a next step",
          "You want the pipeline total and the weekly review without setup",
        ],
      },
    ],
  },
  {
    slug: "monday-com",
    title: "monday.com vs Wakeupsales for a solo business or a small team",
    description: "monday.com is built for teams with many boards and automations. Wakeupsales is for a solo business or a small team running a pipeline.",
    intro:
      "monday.com is a work platform for teams. It has boards for almost every department and automations between them. If you run the business alone, most of that is more than you need.",
    sections: [
      {
        heading: "What monday.com is good at",
        paragraphs: [
          "monday.com works well when several people share boards and each team has its own process. It has automations, dashboards and integrations for teams that already use many tools.",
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
        ],
        bullets: [
          "Many settings for people you do not have",
          "Boards and automations to set up before the first deal",
        ],
      },
      {
        heading: "Choose monday.com when",
        bullets: [
          "You have a team, and the sales work is shared across several people",
          "You need automations between sales, delivery and finance boards",
        ],
      },
      {
        heading: "Choose Wakeupsales when",
        bullets: [
          "You are the whole sales team",
          "You want one pipeline you can read in two minutes each morning",
        ],
      },
    ],
  },
];

export const USE_CASES: Resource[] = [
  {
    slug: "freelance-designers",
    title: "A CRM for freelance designers",
    description: "Track design inquiries, proposals and the work you have booked, with a next step on every one.",
    intro:
      "Design work comes from referrals, a portfolio contact form and a few platforms. Most inquiries stall after the first reply. A pipeline with a next step on each one shows which replies are still owed.",
    sections: [
      {
        heading: "Stages that fit a design business",
        bullets: [
          "Inquiry: a message came in and nobody has replied",
          "Call booked: a discovery call is on the calendar",
          "Proposal sent: scope and price are with the client",
          "Booked: deposit in, project started",
          "Delivered: final files sent and the review is done",
        ],
      },
      {
        heading: "What to put on each deal",
        paragraphs: [
          "Write the project type, the rough budget and the date the client needs it by. Add the next step with a date: reply by Thursday, send the proposal on Monday, or chase the deposit.",
        ],
      },
      {
        heading: "What the weekly review catches",
        paragraphs: [
          "Proposals that have sat in one stage for two weeks are the usual loss. A short review each week shows which ones to follow up before the client moves on.",
        ],
      },
    ],
  },
  {
    slug: "consultants",
    title: "A CRM for independent consultants",
    description: "Keep long sales cycles visible, with notes from each meeting and the next step after it.",
    intro:
      "Consulting deals take months. Between the first call and the signed contract there are several meetings, a proposal, a legal review and often a second round with someone new. A pipeline keeps that path visible.",
    sections: [
      {
        heading: "Stages that fit a long sales cycle",
        bullets: [
          "Intro: first call done, need confirmed",
          "Scoping: working out the problem and the deliverables",
          "Proposal: written and waiting for a decision",
          "Negotiating: terms and timing under discussion",
          "Signed: contract signed and work scheduled",
        ],
      },
      {
        heading: "Log each meeting as an activity",
        paragraphs: [
          "A short note after each call is enough. What did they care about, who else is involved, and what did you agree to send. Then set the next step, with a date.",
        ],
      },
      {
        heading: "Deals that go quiet",
        paragraphs: [
          "Long deals often go quiet for weeks without anyone deciding no. A deal that has not moved in your usual time is worth a message. Set a next step for that day so it shows up in the morning list.",
        ],
      },
    ],
  },
  {
    slug: "photographers",
    title: "A CRM for freelance photographers",
    description: "Manage shoot inquiries, booked sessions and deliveries in one pipeline, with the date of each shoot.",
    intro:
      "Photography bookings have a date that does not move. A pipeline helps you see which inquiries are still open before the shoot calendar fills, and which booked sessions still need a delivery date.",
    sections: [
      {
        heading: "Stages that fit a booking business",
        bullets: [
          "Enquiry: asked about a date or a package",
          "Quote sent: price and package are with the client",
          "Booked: deposit in and the date is held",
          "Shot: session done, edits in progress",
          "Delivered: gallery sent and the balance settled",
        ],
      },
      {
        heading: "Put the shoot date in the next step",
        paragraphs: [
          "Write the shoot date in the next step on each booked deal. A reminder to send the gallery two days after the shoot is a next step too.",
        ],
      },
      {
        heading: "Quotes that stop at the first reply",
        paragraphs: [
          "Many quotes stop after one email. A next step on each quote, with a date, makes the follow-up happen on time.",
        ],
      },
    ],
  },
  {
    slug: "bookkeepers",
    title: "A CRM for solo bookkeepers",
    description: "Follow up on prospective clients and onboarding, and keep the renewal dates visible.",
    intro:
      "A bookkeeping practice grows through referrals and a few direct inquiries. Most of the revenue is in ongoing clients, so the pipeline also needs to show when a client is due for a review or a renewal.",
    sections: [
      {
        heading: "Stages that fit a bookkeeping practice",
        bullets: [
          "Lead: referral or inquiry received",
          "Discovery: call done, software and volume known",
          "Proposal: monthly fee and onboarding sent",
          "Onboarding: access and history being collected",
          "Active: monthly work running",
        ],
      },
      {
        heading: "Renewals as next steps",
        paragraphs: [
          "Set a next step on each active client for the next review date. That puts renewals on the same list as new inquiries.",
        ],
      },
      {
        heading: "Keep the notes short",
        paragraphs: [
          "Write down the software used, the filing deadlines and anything the client asked you not to forget. Those three lines save a call later.",
        ],
      },
    ],
  },
  {
    slug: "coaches",
    title: "A CRM for solo coaches",
    description: "Track discovery calls, enrolments and check-ins with a next step after each one.",
    intro:
      "Coaching sells through conversations. A prospect might take three calls before they enrol, and an enrolled client needs check-ins. A pipeline keeps both on one list, so no call is left without a follow-up.",
    sections: [
      {
        heading: "Stages that fit a coaching business",
        bullets: [
          "Applied: filled in the form or sent a message",
          "Discovery call: call booked or done",
          "Offer sent: program and price shared",
          "Enrolled: payment in, start date set",
          "Check-in: active client with the next session on the calendar",
        ],
      },
      {
        heading: "After every call",
        paragraphs: [
          "Write one line about what they want to change, and one line on what you offered. Then set the next step: send the offer, book the second call or confirm the start date.",
        ],
      },
      {
        heading: "Quiet prospects",
        paragraphs: [
          "A prospect who went quiet after a call is not a no. A next step with a date for a short check-in message gives it a real chance.",
        ],
      },
    ],
  },
];

export const GUIDES: Resource[] = [
  {
    slug: "set-up-a-pipeline-for-one-person",
    title: "How to set up a sales pipeline for a solo business or a small team",
    description: "Pick stages that match how you sell, then set what each stage means before you add deals.",
    intro:
      "A pipeline is a set of stages a deal moves through. You need four to six stages, and each one should mean something you can check. Here is how to build one in an afternoon.",
    sections: [
      {
        heading: "1. Write down how a sale actually goes",
        paragraphs: [
          "Think about your last three clients. What happened first, and what happened before the money arrived? Use their steps, not the steps in a sales book.",
        ],
      },
      {
        heading: "2. Turn the steps into stages",
        paragraphs: [
          "Each stage is a point where the deal is in a known state. Use a name that says what has happened, like Proposal sent, not a name that says what you hope will happen, like Closing soon.",
        ],
        bullets: [
          "Pick four to six stages",
          "Give each one a rule: a deal enters it when something specific happens",
          "Finish with one stage for won and one for lost",
        ],
      },
      {
        heading: "3. Add the deals you already have",
        paragraphs: [
          "Put in the open deals first. For each one, set the stage by its rule, not by how you feel about it. Most people find two or three deals in the wrong stage.",
        ],
      },
      {
        heading: "4. Set a next step on every open deal",
        paragraphs: [
          "A next step is one action with a date. Reply to Ana by Thursday is a next step. Follow up is not. Deals without one are the ones that go quiet.",
        ],
      },
      {
        heading: "5. Check it once a week",
        paragraphs: [
          "Every week, read the stages from the top. Move what has changed, and add a next step to anything that does not have one. Ten minutes is enough.",
        ],
      },
    ],
  },
  {
    slug: "follow-up-with-leads-you-forgot",
    title: "How to follow up with leads you forgot",
    description: "A simple routine that finds the leads waiting on you and gets a reply out the same day.",
    intro:
      "Most lost deals are not lost on price. They stop because nobody sent the second message. This routine finds the leads that are waiting on you and gets each one a reply.",
    sections: [
      {
        heading: "1. Find everything that is waiting on you",
        paragraphs: [
          "List every open deal where the next thing to happen is your move. Include the ones marked as quiet. If you use a spreadsheet, sort by last contact date and read the oldest first.",
        ],
      },
      {
        heading: "2. Sort by what you would lose",
        paragraphs: [
          "Start with the largest deals and the ones closest to a decision. A small inquiry can wait an hour. A proposal from last week cannot.",
        ],
      },
      {
        heading: "3. Write one short message per lead",
        paragraphs: [
          "Mention what they asked about, and ask one question they can answer in a line. Do not apologise for the gap. Use the templates page if you want a starting draft.",
        ],
      },
      {
        heading: "4. Set the next step before you close the tab",
        paragraphs: [
          "If you sent the message, the next step is the reply check: look again on Monday. If you did not reply yet, the next step is the reply itself, with today's date.",
        ],
      },
    ],
  },
  {
    slug: "spot-a-stuck-deal",
    title: "How to spot a stuck deal before it dies",
    description: "A deal that has not moved in your usual time is usually stuck. Find them with three checks.",
    intro:
      "A stuck deal looks active in your head, but nothing has happened on it for a while. Three checks will show you which ones they are before the client decides for you.",
    sections: [
      {
        heading: "1. Compare time in stage to your normal time",
        paragraphs: [
          "Look at how long your last few deals took to move from each stage. If a proposal usually gets an answer in ten days, a deal at twenty days is stuck.",
        ],
      },
      {
        heading: "2. Check for a next step with a date",
        paragraphs: [
          "A stuck deal often has no next step, or one with a date that already passed. Both are the same problem: nothing is planned.",
        ],
      },
      {
        heading: "3. Ask one question to the client",
        paragraphs: [
          "Send a short message that asks for a yes, no or a date. Something like: Is the timing still right for this, or should we pause it for now? A clear answer, even a no, is better than silence.",
        ],
      },
    ],
  },
  {
    slug: "move-from-a-spreadsheet-to-a-crm",
    title: "How to move from a spreadsheet to a CRM",
    description: "Keep the sheet for the numbers, move the live deals into a pipeline, and avoid double entry.",
    intro:
      "Moving from a spreadsheet is less work than it looks if you move only the live deals. Old closed deals can stay in the sheet as an archive.",
    sections: [
      {
        heading: "1. Pick the cut-off date",
        paragraphs: [
          "Choose one date. Every deal still open on that date moves to the pipeline. Deals closed before it stay in the sheet.",
        ],
      },
      {
        heading: "2. Add open deals by hand",
        paragraphs: [
          "Typing thirty open deals takes an hour, and it makes you look at each one once. That look is useful. Copy the name, value, stage and next step for each.",
        ],
      },
      {
        heading: "3. Set the rule for the sheet",
        paragraphs: [
          "After the cut-off, the pipeline is the only place to change a deal. Keep the sheet as the record of past work, and do not edit it for live deals.",
        ],
      },
      {
        heading: "4. Export when you need the file",
        paragraphs: [
          "The CSV export gives you every deal as a file you can open in a spreadsheet. Use it for a year-end report or a backup.",
        ],
      },
    ],
  },
  {
    slug: "run-a-weekly-pipeline-review",
    title: "How to run a weekly pipeline review in 15 minutes",
    description: "A fixed set of questions, asked at the same time each week, that keeps the pipeline honest.",
    intro:
      "A weekly review is the habit that keeps a pipeline accurate. It takes fifteen minutes, and it is the same questions each time, so you do not have to think about what to check.",
    sections: [
      {
        heading: "1. Clear the stale deals",
        paragraphs: [
          "Read every deal that has not moved in your usual time. For each one, pick one: move it, set a next step, or mark it lost. Do not leave one without a decision.",
        ],
      },
      {
        heading: "2. Check the next steps for the week",
        paragraphs: [
          "Read the next steps due in the next seven days. Is any of them unrealistic? Move those dates now, not on the day.",
        ],
      },
      {
        heading: "3. Look at what came in",
        paragraphs: [
          "Count the new deals this week and the ones you lost. A week with no new deals is a signal to do outreach, not a reason to feel bad.",
        ],
      },
      {
        heading: "4. Write the one thing for next week",
        paragraphs: [
          "Choose one thing that will move the pipeline most. A follow-up round, a proposal to finish or a referral to ask for. One thing is enough.",
        ],
      },
    ],
  },
];

export const TEMPLATES: Resource[] = [
  {
    slug: "follow-up-email-templates",
    title: "Follow-up email templates for quiet leads",
    description: "Three short follow-up emails you can copy and change: after a call, after a proposal, and after silence.",
    intro:
      "These are starting points. Change the details to match the conversation. Short messages with one question get more replies than long ones.",
    sections: [
      {
        heading: "After a discovery call",
        template:
          "Hi [name],\n\nThanks for the call today. You mentioned [the problem they described]. I can send a short plan for that by [day].\n\nIs [day] still a good day for you to see it?\n\n[Your name]",
      },
      {
        heading: "After a proposal with no reply",
        template:
          "Hi [name],\n\nI wanted to check the proposal I sent on [date]. Is there anything in it you would like changed, or should we pause it for now?\n\nEither answer helps me plan my week.\n\n[Your name]",
      },
      {
        heading: "After silence for two weeks",
        template:
          "Hi [name],\n\nI have not heard back, so I will assume the timing is off. I am happy to close this out. If it is still on your list, reply with a date and I will hold a slot.\n\n[Your name]",
      },
    ],
  },
  {
    slug: "pipeline-stages-template",
    title: "Pipeline stages template with entry rules",
    description: "Five stages for a service business, with the rule for when a deal enters each one.",
    intro:
      "Copy these stages, then edit the rules so they match the work you do. A stage is only useful if the rule for entering it is clear enough to check.",
    sections: [
      {
        heading: "The stages",
        template:
          "1. Inquiry: they asked for information. Enters when the first message arrives.\n2. Call booked: a call is in the calendar. Enters when the time is confirmed.\n3. Proposal sent: scope and price are with them. Enters when the proposal leaves your inbox.\n4. Won: they agreed in writing and paid the first invoice. Enters when the payment or signed document arrives.\n5. Lost: they said no or went quiet after two follow-ups. Enters when you record the decision.",
      },
      {
        heading: "How to use it",
        bullets: [
          "Keep stage names short and about what has happened",
          "Write one rule per stage, and check it before you move a deal",
          "Review the rules once a quarter and change any that stopped being true",
        ],
      },
    ],
  },
  {
    slug: "proposal-outline",
    title: "Proposal outline for a service business",
    description: "A one-page proposal structure with the sections clients read first and the ones they skip.",
    intro:
      "A good proposal is short. Clients read the first half carefully and skim the rest, so put the decision points near the top.",
    sections: [
      {
        heading: "Outline",
        template:
          "Title and date\n\n1. The problem, in the client's words\n2. What you will do, in three to five steps\n3. What you will deliver, and when\n4. Price, with what is included and what is not\n5. Next step: the date you need an answer by, and how to say yes\n\nAttach anything extra as a separate file.",
      },
      {
        heading: "Writing tips",
        bullets: [
          "Repeat the client's problem in their words in the first paragraph",
          "Name what is not included, so nobody assumes it is",
          "End with one next step and a date",
        ],
      },
    ],
  },
  {
    slug: "weekly-review-checklist",
    title: "Weekly pipeline review checklist",
    description: "A printable checklist for a fifteen-minute review of the pipeline every week.",
    intro:
      "Print this or paste it into a note. Tick each line in order. The order matters: clear the stale deals first, then plan the week.",
    sections: [
      {
        heading: "Checklist",
        bullets: [
          "Read every deal not moved in your usual time, and decide: move, set a next step, or mark lost",
          "Check next steps for the next seven days, and move any date that is not realistic",
          "Count new deals and losses this week",
          "Note one thing that will move the pipeline most next week",
          "Set the time for next week's review in your calendar",
        ],
      },
    ],
  },
  {
    slug: "lead-intake-checklist",
    title: "Lead intake checklist for new inquiries",
    description: "The six fields to capture for every new lead, so the first reply has what it needs.",
    intro:
      "The first reply is easier to write when the lead form or first message has these six things. Use it as a checklist when you add a new lead by hand.",
    sections: [
      {
        heading: "Fields to capture",
        bullets: [
          "Name and the company, if there is one",
          "Where they came from: referral, search, social or a directory",
          "What they need, in their words",
          "Rough budget or a range, if they gave one",
          "When they need it by",
          "The next step, with a date",
        ],
      },
      {
        heading: "Why the next step matters most",
        paragraphs: [
          "A lead with no next step waits in the list with no reason to move. Write the date you will reply, even if it is the same day.",
        ],
      },
    ],
  },
];
