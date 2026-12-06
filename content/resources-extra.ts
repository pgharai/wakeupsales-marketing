// Extra body sections for the 20 resource pages, so each page reaches 800+ words.
// They are merged into COMPARE, USE_CASES, GUIDES and TEMPLATES in content/resources.ts.
// Product claims stay with the approved facts (one free pipeline, up to 100 open deals, no trial clock).
// Competitor claims stay general, and anything unverified is marked "To verify".

import type { Section } from "./resources";

export const EXTRA_SECTIONS: Record<string, Section[]> = {
  // ---------- Comparisons ----------
  notion: [
    {
      heading: "Who should keep Notion and who should move",
      paragraphs: [
        "Notion works well for notes, documents and light task lists. It can also hold a list of deals. The real question is whether you want to maintain that list every week.",
        "Keep Notion if you have fewer than five open deals and you never miss a follow-up. Move to a CRM if you lose track of who to contact, or if you spend Friday afternoon rebuilding views instead of selling.",
      ],
    },
    {
      heading: "A quick test before you switch",
      paragraphs: [
        "Write down the last three deals you lost. For each one, ask why. If the reason was a missed follow-up, an unclear stage, or a deal you forgot existed, a pipeline with stages and dates fixes that more directly than another page of notes.",
      ],
      bullets: [
        "Count how many deals you track in Notion today.",
        "Count how many follow-up dates you set in the last week.",
        "Time how long your weekly review takes.",
      ],
    },
  ],
  airtable: [
    {
      heading: "What a base needs before it works as a pipeline",
      paragraphs: [
        "An Airtable base can work as a CRM when it has one table for contacts, one for deals and one for activities. Each deal needs a stage, a value, a next action and a date. Without those fields, the base becomes a list of records with no clear next step.",
        "Plan the fields on paper first. Start with five stages, then write what each stage means in your own words. Write an exit rule for each one. For example, a deal moves to 'proposal sent' only after the proposal leaves your inbox.",
      ],
    },
    {
      heading: "Keep the setup small",
      paragraphs: [
        "Most solo operators need fewer fields than they expect. A name, a company, an email, a deal value, a stage, a next date and a note cover most sales. Add a field only when you check it in a weekly review. Fields you never read make the table harder to scan.",
        "If you find yourself building formulas for totals, stop and ask whether you need a forecast. A pipeline with deal values and stages often answers that question without any formulas.",
      ],
    },
  ],
  "google-sheets": [
    {
      heading: "Where a spreadsheet pipeline breaks",
      paragraphs: [
        "A sheet works until the second or third time you copy a row to a new tab. The same deal then lives in two places, and the values disagree. A sheet also has no reminders, so a follow-up date only works if you open the file on the right day.",
        "Look for these signs: duplicate rows, stage names spelled three different ways, and a notes column that holds the only record of a call.",
      ],
    },
    {
      heading: "Clean up before you move your data",
      paragraphs: [
        "Before you move your data, sort the sheet by stage and remove duplicate rows. Choose one spelling for each stage. Delete empty columns. A clean export makes the import faster and keeps old mistakes out of the new tool.",
      ],
      bullets: [
        "Remove duplicate contacts by email address.",
        "Replace free-text stage names with a fixed list.",
        "Turn each next-step note into a dated task.",
      ],
    },
  ],
  trello: [
    {
      heading: "Why a board feels right, and where it gets stuck",
      paragraphs: [
        "Trello cards move across columns, which looks like a pipeline. The problem is that a card holds one column position and a small set of details. A deal often needs a contact, a company, a value and several dated calls.",
        "A board works for a short list of projects. It gets harder when you need totals, a forecast or a record of every call. Test your board with one question: can I see my expected revenue for this month? If not, you need more than columns.",
      ],
    },
    {
      heading: "Keep the good part of the board",
      paragraphs: [
        "You can keep the visual habit of moving deals across stages. Name your CRM stages the same way as your board columns, so the weekly review feels familiar. Then add the fields a board does not hold, such as deal value and the next date.",
      ],
      bullets: [
        "Keep the same stage names as your columns.",
        "Add a deal value to every deal.",
        "Log each call as an activity, not as a card comment.",
      ],
    },
  ],
  "monday-com": [
    {
      heading: "Who monday.com is built for",
      paragraphs: [
        "monday.com is a work management tool with boards, automations and dashboards. Teams often use it to track projects, content plans and operations. A solo seller can use a board for deals, but the setup is closer to project tracking than to a daily sales routine.",
        "If you run projects for clients, a board can hold both delivery tasks and sales steps. If you mostly chase leads, a CRM with stages, follow-up dates and deal totals takes less setup.",
      ],
    },
    {
      heading: "Questions to ask before you choose",
      paragraphs: [
        "Start with what you need to see on Monday morning. A simple answer is 'deals to chase today.' Then test each tool with five real deals. Time how long it takes to log a call and to find the next step for one contact. The tool that makes both quick is the right fit for your work.",
      ],
      bullets: [
        "How many clicks does it take to log a call?",
        "Can you see every overdue deal in one view?",
        "Does the setup assume a team, even when you work alone? To verify on the current plan pages.",
      ],
    },
  ],

  // ---------- Use cases ----------
  "freelance-designers": [
    {
      heading: "Track projects and leads in one place",
      paragraphs: [
        "Freelance designers often juggle inquiry emails, a proposal, a deposit and a delivery date. A CRM keeps the sales side in one pipeline and the project details on each deal. Use one stage for each step: inquiry, brief received, proposal sent, deposit paid and won.",
        "Add the project scope and the due date to the deal. When a client asks about a file from last month, the answer sits in the deal record, not in a folder you have to search.",
      ],
    },
    {
      heading: "A worked example for a brand identity project",
      paragraphs: [
        "Say you receive an inquiry on Monday for a brand identity project. You log it as a deal at the inquiry stage with the next action: send the brief form by Wednesday. On Wednesday the brief comes back, so you move the deal to brief received and set a proposal date for Friday.",
        "Sample data: one deal, one contact and two dated activities. Each step takes about two minutes, and the deal shows the next date at a glance.",
      ],
    },
  ],
  consultants: [
    {
      heading: "Track engagements, not just prospects",
      paragraphs: [
        "Consultants sell projects that run for weeks. A pipeline should track the prospect, then the engagement, then the renewal or the next project. Use one deal per engagement, and add an active stage so you can see current work next to your sales work.",
        "Record the scope, the agreed end date and the next check-in. Those three fields show when a client needs attention. They also help you spot an expansion before the current work ends.",
      ],
    },
    {
      heading: "A weekly check that takes ten minutes",
      paragraphs: [
        "Each Friday, open the pipeline and read every deal aloud in one sentence: client, stage and next step. If you cannot write the next step, the deal needs a call this week. This check catches quiet deals before they go cold.",
      ],
      bullets: [
        "Deals with no next date.",
        "Proposals older than two weeks.",
        "Active clients with a review date in the next 60 days.",
      ],
    },
  ],
  photographers: [
    {
      heading: "Book a shoot without losing the lead",
      paragraphs: [
        "Photography inquiries arrive by email, social messages and referrals. They all need a quick reply with dates, packages and a way to book. A pipeline with stages for inquiry, date held, contract sent and booked shows where each client stands.",
        "Use the deal value for the package price. Use the date field for the shoot date. When a date is held but the contract is not signed, the deal shows that gap in plain view.",
      ],
    },
    {
      heading: "What to track for each shoot",
      paragraphs: [
        "Keep the following on each deal: shoot date, location, package, deposit status and delivery date. Deliveries often run late because nobody set a date when the shoot was booked. A delivery date on the deal prevents that.",
      ],
      bullets: [
        "Shoot date and location.",
        "Package and price.",
        "Deposit paid or not.",
        "Delivery date promised to the client.",
      ],
    },
  ],
  bookkeepers: [
    {
      heading: "Why a client list is not a pipeline",
      paragraphs: [
        "Bookkeepers often keep one list of clients and another list of leads. A pipeline joins them. A lead becomes a client only when the engagement starts, and the same record then shows the monthly work.",
        "Keep the lead side simple: source, service asked for and next call. When the deal is won, move it into a client stage that carries the monthly fee and the start date.",
      ],
    },
    {
      heading: "Track renewals and the busy season",
      paragraphs: [
        "Bookkeeping work repeats. Set a renewal date on every client, and set a reminder to review the engagement before it expires. Tax season brings a surge of questions. A dated reminder on the deal helps you answer on time without rebuilding your calendar.",
        "Use a stage called renewal due to group clients who need a fee review in the next quarter. Review that group once a month.",
      ],
    },
    {
      heading: "A worked example for a referral",
      paragraphs: [
        "A client refers a florist to you on Tuesday. You log a deal with the source set to referral, the service set to monthly bookkeeping and the next step set to a call on Thursday. On Thursday the florist agrees to a discovery call, so you move the deal to call booked and add a note about the monthly transaction count they quoted.",
        "Sample data: one contact, one deal and one referral source. Four fields matter here: source, service, next step and date.",
      ],
    },
    {
      heading: "Keep financial records out of the CRM",
      paragraphs: [
        "Client files can include bank details and tax numbers. Store only what the sale needs. Keep account numbers and documents in your accounting system, and use the CRM for contact details, notes and stages.",
      ],
    },
  ],
  coaches: [
    {
      heading: "Set up a pipeline for session bookings",
      paragraphs: [
        "Coaches sell sessions, programs and retainers. Start with stages that match how a client decides: enquiry, discovery call, proposal, paid and active. Each stage tells you the next action, so the list becomes a plan for the week.",
        "Record the program name and price on the deal. When a client asks about a payment plan, the deal shows what was agreed, and you can answer without searching through messages.",
      ],
    },
    {
      heading: "Follow up without sounding pushy",
      paragraphs: [
        "Many coaching deals close after the third or fourth follow-up, but many coaches stop after one. Set a dated reminder for each follow-up. Write each message as a short note about what the client said, not as a sales script.",
      ],
      bullets: [
        "Day 2 after the call: send a summary and one question.",
        "Day 7: share a resource that answers their main concern.",
        "Day 14: ask whether the timing is right, and offer one clear next step.",
      ],
    },
  ],

  // ---------- Guides ----------
  "set-up-a-pipeline-for-one-person": [
    {
      heading: "Common mistakes when you build the pipeline",
      paragraphs: [
        "The most common mistake is too many stages. Eight stages look thorough, but each extra stage adds one more decision every time you update a deal. Start with four or five. You can split a stage later if a deal keeps getting stuck in it.",
        "The second mistake is stages with no exit rule. A stage called proposal can mean a draft on your desk or a proposal in the client's inbox. Write one sentence that says when a deal enters and leaves each stage.",
      ],
      bullets: [
        "Using more than six stages before you have run a month of deals.",
        "Leaving deal values blank, so the forecast shows nothing.",
        "Setting no next date on open deals.",
      ],
    },
  ],
  "follow-up-with-leads-you-forgot": [
    {
      heading: "What to say when you come back after silence",
      paragraphs: [
        "A message that starts with 'Just checking in' makes the reader do the work. Name the last thing you discussed, then offer one simple next step. For example: 'You asked about the monthly plan last month. Should I send the figures again, or would a short call be easier?'",
        "Keep the message under five sentences. A short note gets read on a phone between meetings, and a short question is easier to answer than a long one.",
      ],
    },
    {
      heading: "How long to wait between messages",
      paragraphs: [
        "A common rhythm is a message after two days, another after a week and a last one after two weeks. Pause the sequence once the lead replies. If there is no answer after three messages, mark the deal as lost with a reason, and set a date to check again in three months.",
      ],
    },
    {
      heading: "Why a polite reminder works better than a pushy one",
      paragraphs: [
        "A reminder that gives the lead an easy way to say no often gets a reply. Clients who are busy may simply need permission to step back. A clear close, such as 'I will stop here unless you want to continue,' respects their time and often brings a decision.",
        "Keep the tone calm and specific. Mention one concrete point from your last talk, and skip guilt words like 'sorry to bother you.'",
      ],
    },
  ],
  "spot-a-stuck-deal": [
    {
      heading: "What a stuck deal looks like",
      paragraphs: [
        "A stuck deal has an open stage, an old date and no recent activity. It does not always look bad. The client may reply politely and still never sign. The signs below help you spot it before the month ends.",
      ],
      bullets: [
        "The deal has stayed in one stage for more than two weeks.",
        "The last activity is older than the date you planned for it.",
        "The client has not answered the last two messages.",
      ],
    },
    {
      heading: "Three questions to get it moving",
      paragraphs: [
        "Ask the client three direct questions by email or on a call. What changed since we last spoke? What would make this a yes? Is there a date when this should be decided? Their answers tell you whether the deal is alive, paused or lost.",
        "Record the answers in the deal. A dated note makes the next review faster, and it shows you which deals need a clear decision.",
      ],
    },
  ],
  "move-from-a-spreadsheet-to-a-crm": [
    {
      heading: "Plan the switch in one afternoon",
      paragraphs: [
        "A switch goes well when you pick a day and finish it. Start by listing the columns in your sheet. Mark each one as a contact field, a deal field, a note or unused. Columns you never read can stay behind.",
        "Next, import a small set of ten to twenty rows as a test. Check that names, values and dates landed in the right fields. Then import the rest.",
      ],
      bullets: [
        "Export the sheet as a CSV file.",
        "Map each column to one field in the CRM.",
        "Import ten rows, then check them.",
        "Import the full list and archive the sheet.",
      ],
    },
    {
      heading: "Keep the sheet as a backup for one month",
      paragraphs: [
        "Do not delete the sheet on the day you switch. Keep it for one month as a backup. If you find a missing note, you can copy it across. After a month of working in the CRM, the sheet is no longer your source of truth.",
      ],
    },
    {
      heading: "Check the import for common errors",
      paragraphs: [
        "Most import problems come from dates and currency. A date typed as 03/04 can mean March 4 or April 3, depending on the region of the sheet. Check five deals with dates in each month to confirm the format.",
        "Values with currency symbols or commas can also import as text. Remove the symbols before you export, so the deal values add up in the pipeline total.",
      ],
    },
  ],
  "run-a-weekly-pipeline-review": [
    {
      heading: "Set the time and the rules",
      paragraphs: [
        "Pick one time each week, such as Friday at 3 pm, and keep it. The review needs 20 to 30 minutes. Use a fixed agenda, so the meeting stays short. Each deal gets one of three outcomes: next step set, closed or paused with a reason.",
        "Do the review alone or with your partner. Either way, the rule is the same: no deal leaves the review without a next step or a clear close reason.",
      ],
    },
    {
      heading: "A simple agenda for the review",
      paragraphs: [
        "Start with the numbers, then the deals. Check the open deal count, the total value, and the deals that closed this week. Then go through the stuck deals, one by one, and decide what to do.",
      ],
      bullets: [
        "Open deals and total value.",
        "Deals won and lost this week, with reasons.",
        "Deals with no next date.",
        "Three priorities for the next week.",
      ],
    },
    {
      heading: "What to do when the review runs long",
      paragraphs: [
        "If the review takes more than 30 minutes, the pipeline has too many open deals or too many stages. Close the deals that have had no activity for 30 days, and move them to lost with a reason. A shorter list makes the next review faster.",
        "Do not solve a deal during the review. Set a task for the deal, then move on. The review finds the problems. The rest of the week fixes them.",
      ],
    },
  ],

  // ---------- Templates ----------
  "follow-up-email-templates": [
    {
      heading: "A template for a lead who went quiet",
      paragraphs: [
        "Use this when a lead stops replying after a proposal or a call. Keep the subject line short and specific. Include one question the lead can answer in a single line.",
      ],
      template: `Subject: Still on for the pipeline plan?

Hi [first name],

We spoke on [date] about [topic]. Are you still looking to sort that out this quarter?

If the timing has moved, that is fine. Tell me when it suits, and I will follow up then.

[your name]`,
    },
    {
      heading: "A template for a lead who asked for a price",
      paragraphs: [
        "Send this when a lead asks for a price before you have talked through the scope. Give a range only if you have set one. Otherwise, offer a short call to confirm the details first.",
      ],
      template: `Subject: Your question about pricing

Hi [first name],

Thanks for asking about pricing. The right figure depends on [the two or three things that change the scope].

Could we spend 20 minutes on a call this week? I will send a written quote within one working day after the call.

[your name]`,
    },
  ],
  "pipeline-stages-template": [
    {
      heading: "A stage definition sheet you can copy",
      paragraphs: [
        "Write one line for each stage. The definition should say what must be true for a deal to enter the stage. This turns a vague label into a rule you can check during the weekly review.",
      ],
      template: `Stage 1: Lead
Enters when: a new inquiry arrives.
Leaves when: a discovery call is booked.

Stage 2: Discovery
Enters when: the first call is booked.
Leaves when: you agree the scope in writing.

Stage 3: Proposal sent
Enters when: the proposal leaves your inbox.
Leaves when: the client says yes or no.

Stage 4: Won
Enters when: the client signs or pays.
Leaves when: never (keep the record).

Stage 5: Lost
Enters when: the client declines or goes silent after three follow-ups.
Record the reason.`,
    },
    {
      heading: "How to use the stages in practice",
      paragraphs: [
        "Print the definitions and keep them next to your screen for the first month. Each time you move a deal, check the rule. If the rule does not fit the deal, change the rule, not the deal. Your definitions should match the way your sales actually run.",
        "After a month, count how many deals sit in each stage. A stage with most of your deals may need to be split. A stage with none may not be needed.",
      ],
    },
  ],
  "proposal-outline": [
    {
      heading: "What to put in each part of a proposal",
      paragraphs: [
        "A short proposal wins more often than a long one. Clients need to see the problem, your plan, the price and the next step. Keep each part to a few lines. Use the client's own words for the problem.",
      ],
      bullets: [
        "The problem, in the client's words.",
        "What you will do, in three to five steps.",
        "What the client gets at the end.",
        "The price and what it includes.",
        "The date the offer expires, and the next step.",
      ],
    },
    {
      heading: "Log the proposal in the pipeline",
      paragraphs: [
        "Once you send the proposal, move the deal to the proposal stage. Set the next date for the follow-up, usually two or three working days later. A proposal with no date in the pipeline is easy to forget.",
        "Store the sent version on the deal. When the client asks what you quoted, you can answer from the record.",
      ],
    },
    {
      heading: "When to send a shorter proposal",
      paragraphs: [
        "A small job, such as a single session or a one-page audit, needs a short proposal. Two paragraphs and one price are enough. Save the full outline for projects that run for several weeks or need approval from more than one person.",
        "If the client needs a longer proposal, send a short version first. Ask whether the scope fits. The detailed version can follow once the client agrees on the direction.",
      ],
    },
    {
      heading: "Reuse the outline for the next proposal",
      paragraphs: [
        "Keep one master copy of the outline with the parts you use most. Each new proposal starts from that copy, and you only edit the problem, the steps and the price. This takes less time than rewriting the proposal from a blank page, and it keeps the structure consistent.",
      ],
    },
  ],
  "weekly-review-checklist": [
    {
      heading: "Checklist for the weekly review",
      paragraphs: [
        "Work through this list in order. Each item is quick. The goal is to end the review with a next step on every open deal, and a clear list of what to do on Monday.",
      ],
      bullets: [
        "Count open deals and add up their values.",
        "Open every deal with a date in the past and set a new date.",
        "Check each proposal sent in the last two weeks.",
        "Close or pause any deal with no activity for 30 days.",
        "Log the reason for each deal you won or lost this week.",
        "Pick the three deals you will work on first on Monday.",
      ],
    },
    {
      heading: "A template for the review notes",
      paragraphs: [
        "Keep the notes short. Use the same format each week, so you can compare weeks later. The notes show the trend, not just the total.",
      ],
      template: `Week of [date]

Open deals: [number], total value [amount]
Won this week: [names and values]
Lost this week: [names and reasons]

Stuck deals:
- [name]: [what is blocking it] / next step [action] by [date]

Priorities for next week:
1. [deal]
2. [deal]
3. [deal]`,
    },
    {
      heading: "Who should attend a solo review",
      paragraphs: [
        "A solo seller is both the sales lead and the admin. Use the review to switch hats on purpose. Start with the numbers as if you were a manager. Then review the deals as if you were the seller.",
        "If you work with a partner, share the same notes before the meeting. Each person then arrives with the same facts, and the meeting stays focused on decisions.",
      ],
    },
    {
      heading: "How to tell if the review is working",
      paragraphs: [
        "A good review shortens over time. After a month, most deals should have a next date when you open the pipeline. The number of deals with no next step should fall each week. If it does not, the review is a report, not a decision meeting.",
        "Track two numbers in your notes: the number of open deals and the number of deals you moved forward. Those two figures show whether the pipeline is growing or only getting bigger.",
      ],
    },
  ],
  "lead-intake-checklist": [
    {
      heading: "What to capture on the first contact",
      paragraphs: [
        "Capture the basics on the first message, while the lead is still interested. Do not ask for everything at once. Ask for the details you need to send a useful reply, and fill in the rest on the first call.",
      ],
      bullets: [
        "Name, company and email address.",
        "Where the lead came from, such as referral, search or social.",
        "The service or product they asked about.",
        "Their timing: this month, this quarter or later.",
        "Their budget range, if they share it.",
      ],
    },
    {
      heading: "Assign the first action within one hour",
      paragraphs: [
        "A new lead should have a next action before you close the tab. Set a date for the reply, a call or a document. Leads that wait a day lose interest faster than leads that get a fast, specific reply.",
        "If the lead is a poor fit, say so kindly and log the reason. A clear no saves time for both of you.",
      ],
    },
    {
      heading: "Where to keep the intake answers",
      paragraphs: [
        "Put the intake answers on the deal, not in a separate note. The deal is the place you check before every reply, so the answers should be there. Use the same fields for every lead. That makes it easy to compare where your best leads come from.",
        "Review the sources once a month. If referrals bring the most paid work, ask your best clients for another introduction.",
      ],
    },
    {
      heading: "Keep the intake short on busy days",
      paragraphs: [
        "On a busy day, you may only have time for the first three fields. Save the lead with the name, the source and the next action. Fill in the rest when you have a quiet moment. A partial record with a next date is better than a full record that waits a week.",
      ],
    },
  ],
};
