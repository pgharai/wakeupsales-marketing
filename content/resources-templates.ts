// Free templates. Each page gives a copyable template, a short explanation of when to use it, and a worked example.
// Copyable text uses square-bracket fields that the reader replaces. Product facts are limited to the approved set.
import type { Resource } from "./resources";

export const TEMPLATES: Resource[] = [
  {
    slug: "follow-up-email-templates",
    title: "Follow-Up Email Templates for Quiet Leads: Copy and Send",
    description:
      "Three short follow-up email templates for quiet leads: after a discovery call, after a proposal with no reply, and after two weeks of silence.",
    intro:
      "Follow-up email templates help you write a short message to a lead who has gone quiet. Use the template that matches the last conversation, change the details, and send it the same day. Short messages with one question get more replies than long ones.",
    tldr: [
      "Use the discovery-call template within a day of the call.",
      "Use the proposal template after a week with no answer.",
      "Use the silence template after two weeks, and close the thread kindly.",
    ],
    sections: [
      {
        heading: "Template 1: After a discovery call",
        paragraphs: [
          "Send this within one day of the call. It repeats the problem in the lead's words, offers a next step, and asks for a yes or a day. Replace each bracket with the detail from your call notes. Delete any line you cannot fill.",
        ],
        template:
          "Hi [name],\n\nThanks for the call today. You mentioned [the problem they described]. I can send a short plan for that by [day].\n\nIs [day] still a good day for you to see it?\n\n[Your name]",
      },
      {
        heading: "Template 2: After a proposal with no reply",
        paragraphs: [
          "Send this about a week after the proposal left your inbox. It asks for feedback in a way that is easy to answer, and it gives the lead two clear choices. Both answers help you plan.",
        ],
        template:
          "Hi [name],\n\nI wanted to check the proposal I sent on [date]. Is there anything in it you would like changed, or should we pause it for now?\n\nEither answer helps me plan my week.\n\n[Your name]",
      },
      {
        heading: "Template 3: After silence for two weeks",
        paragraphs: [
          "Send this after two weeks with no reply. It closes the loop without blame, and it leaves the door open. If the lead replies with a date, hold a slot and move the next step to that date.",
        ],
        template:
          "Hi [name],\n\nI have not heard back, so I will assume the timing is off. I am happy to close this out. If it is still on your list, reply with a date and I will hold a slot.\n\n[Your name]",
      },
      {
        heading: "A worked example: a designer's follow-up sequence",
        paragraphs: [
          "A designer has a discovery call on Monday. On Tuesday she sends template 1 with a plan date of Friday. The client replies on Wednesday with a question about timing, so she answers and moves the next step to Friday.",
          "On Friday the plan goes out with a proposal, which she logs as proposal sent. No reply comes for a week. She sends template 2 on the following Friday. Two weeks after the proposal, with still no reply, she sends template 3 and sets the deal to close on the same day if nothing comes back.",
        ],
      },
      {
        heading: "How to make the templates work",
        paragraphs: [
          "A template is a starting point, not a script. The message works when it names the real problem and asks a real question. Change one sentence at least, so it sounds like you wrote it for this lead.",
        ],
        bullets: [
          "Keep the message under five sentences",
          "Ask one question the lead can answer in a line",
          "Send at the same time of day each time, so the rhythm is predictable",
        ],
      },
      {
        heading: "Where to track the next message",
        paragraphs: [
          "Write the date of the next message as the next step on the deal before you send. Then the daily list shows the follow-up when it is due. The [follow-up with leads you forgot](/guides/follow-up-with-leads-you-forgot/) guide explains the full routine.",
        ],
      },
      {
        heading: "Use the templates in the app",
        paragraphs: [
          "Copy a template into your email, then set the next step in Wakeupsales. The free plan has one pipeline and up to 100 open deals, with no trial clock. You can [start on the free plan](/signup/) and set the next step on each lead you are following up.",
        ],
      },
    ],
  },
  {
    slug: "pipeline-stages-template",
    title: "Pipeline Stages Template With Entry Rules for Service Businesses",
    description:
      "A pipeline stages template for a service business, with five stages and a clear rule for when a deal enters each one. Copy it and edit the rules.",
    intro:
      "A pipeline stages template gives you five named stages and a rule for each one. A stage is useful only when its rule is clear enough to check. Copy these stages, then edit the rules so they match the work you do.",
    tldr: [
      "Five stages: inquiry, call booked, proposal sent, won and lost.",
      "Each stage has an entry rule, so you can check it before you move a deal.",
      "Review the rules once a quarter and change any that stopped being true.",
    ],
    sections: [
      {
        heading: "The stages and their rules",
        paragraphs: [
          "Each line below is a stage with the rule for entering it. Keep the names short. Keep the rules specific enough that two people would put the same deal in the same stage.",
        ],
        template:
          "1. Inquiry: they asked for information. Enters when the first message arrives.\n2. Call booked: a call is in the calendar. Enters when the time is confirmed.\n3. Proposal sent: scope and price are with them. Enters when the proposal leaves your inbox.\n4. Won: they agreed in writing and paid the first invoice. Enters when the payment or signed document arrives.\n5. Lost: they said no or went quiet after two follow-ups. Enters when you record the decision.",
      },
      {
        heading: "How to use the stages",
        paragraphs: [
          "Start with these five. Use them for two or three weeks before you change anything. Most stage problems show up as deals that do not fit any rule, and those cases tell you what to rename or split.",
        ],
        bullets: [
          "Keep stage names short and about what has happened",
          "Write one rule per stage, and check it before you move a deal",
          "Review the rules once a quarter and change any that stopped being true",
        ],
      },
      {
        heading: "Why each rule describes an event",
        paragraphs: [
          "A rule that describes an event is easy to check. Proposal sent is true when the proposal has left your inbox. A rule that describes a feeling, such as very interested, is different for every person who reads it. Events keep the pipeline honest.",
        ],
      },
      {
        heading: "A worked example: moving a deal through the stages",
        paragraphs: [
          "A bookkeeper gets an inquiry on Monday. The deal enters Inquiry because the first message arrived. On Wednesday the call is confirmed for Friday, so the deal moves to Call booked. After the call, she sends the proposal on Monday, and the deal moves to Proposal sent.",
          "The client pays the first invoice in week three. The deal moves to Won. A second lead says no on a Tuesday, and the deal moves to Lost with a short reason.",
        ],
      },
      {
        heading: "Adapting the template",
        paragraphs: [
          "Some businesses need an extra stage, such as Scoping for consultants or Shoot booked for photographers. Add one only when a real deal waits there. Remove a stage when no deal has used it for a month.",
        ],
      },
      {
        heading: "Set the stages in the app",
        paragraphs: [
          "In Wakeupsales, you rename stages and change their colours in Settings > Pipelines. Existing deals keep their stage. The [pipeline setup guide](/guides/set-up-a-pipeline-for-one-person/) shows how to write the rules before you add deals.",
        ],
      },
      {
        heading: "Start with these five stages",
        paragraphs: [
          "Copy the five stages into a note, rename them to match your work, and add your open deals. The free plan gives one pipeline and up to 100 open deals. You can [start on the free plan](/signup/) and set the stages in an afternoon.",
        ],
      },
    ],
  },
  {
    slug: "proposal-outline",
    title: "Proposal Outline Template for a Service Business",
    description:
      "A one-page proposal outline for a service business, with the sections clients read first and a clear next step. Copy it and fill in the details.",
    intro:
      "A proposal outline template gives you five sections in a fixed order: the problem, the steps, the deliverables, the price and the next step. A good proposal is short. Clients read the first half carefully and skim the rest, so put the decision points near the top.",
    tldr: [
      "Use five sections in this order: problem, steps, deliverables, price, next step.",
      "Repeat the client's problem in their own words in the first paragraph.",
      "End with one next step and a date, so the decision has a deadline.",
    ],
    sections: [
      {
        heading: "The outline",
        paragraphs: [
          "Copy this outline into your document. Fill in each section in plain words. Keep the whole proposal to one page where you can, and attach anything extra as a separate file.",
        ],
        template:
          "Title and date\n\n1. The problem, in the client's words\n2. What you will do, in three to five steps\n3. What you will deliver, and when\n4. Price, with what is included and what is not\n5. Next step: the date you need an answer by, and how to say yes\n\nAttach anything extra as a separate file.",
      },
      {
        heading: "Writing tips for each section",
        paragraphs: [
          "The first section is the most important. If the client does not see their problem in the first lines, they will stop reading. The price section comes after the steps, so the client understands what they are buying before they see the number.",
        ],
        bullets: [
          "Repeat the client's problem in their words in the first paragraph",
          "Name what is not included, so nobody assumes it is",
          "End with one next step and a date",
        ],
      },
      {
        heading: "A worked example: a three-step proposal",
        paragraphs: [
          "A marketing consultant writes a proposal for a client who wants more booked calls. The problem section repeats the client's words: they get leads but few booked calls. The steps are three: audit the current follow-up, write two new templates, and review results after four weeks.",
          "The deliverables list the audit notes, the templates and a review call in week five. The price is one fixed fee, with a note that the review call is not included. The next step says: reply by Friday to start on the first Monday.",
        ],
      },
      {
        heading: "Mistakes that slow a decision",
        paragraphs: [
          "Long proposals with many options slow the decision, because the client has to compare them. Offer one clear price, and mention an alternative only if the client asked for one.",
        ],
      },
      {
        heading: "Track the proposal in the pipeline",
        paragraphs: [
          "When the proposal leaves your inbox, move the deal to Proposal sent and write the next step with a date. The [follow-up email templates](/templates/follow-up-email-templates/) give you the message for the week after.",
        ],
      },
      {
        heading: "Keep the proposal with the deal",
        paragraphs: [
          "Store the proposal file with the deal in your records, so you can find the exact scope and price when the client returns. In Wakeupsales, the deal's notes are the place to record what was sent and when.",
        ],
      },
      {
        heading: "Start your next proposal",
        paragraphs: [
          "Use this outline for the next proposal you send. You can [start on the free plan](/signup/) to track the deal, then compare the [pricing page](/pricing/) options when you need more pipelines.",
        ],
      },
    ],
  },
  {
    slug: "weekly-review-checklist",
    title: "Weekly Pipeline Review Checklist: A Printable Template",
    description:
      "A printable weekly pipeline review checklist with five lines for a fifteen-minute review. Clear stale deals, plan the week and pick one task.",
    intro:
      "A weekly pipeline review checklist is a short list of lines you tick in order each week. Print it or paste it into a note. The order matters: clear the stale deals first, then plan the week, then pick the one task that moves the pipeline most.",
    tldr: [
      "Tick the five lines in order, each week, at the same time.",
      "Clear stale deals before you plan anything else.",
      "Finish by setting the time for next week's review.",
    ],
    sections: [
      {
        heading: "The checklist",
        paragraphs: [
          "Copy these five lines into a note. Tick each one as you finish it. If a line takes longer than a few minutes, shorten it next week rather than skipping it.",
        ],
        template:
          "[ ] Read every deal not moved in your usual time, and decide: move, set a next step, or mark lost.\n[ ] Check next steps for the next seven days, and move any date that is not realistic.\n[ ] Count new deals and losses this week, in one line.\n[ ] Note one thing that will move the pipeline most next week.\n[ ] Set the time for next week's review in your calendar.",
      },
      {
        heading: "Why the order matters",
        paragraphs: [
          "The first line clears the deals that are going nowhere, so the rest of the review works on a clean list. The second line plans the week with dates you can keep. The last two lines turn the review into a task and a booking.",
        ],
      },
      {
        heading: "A worked example: a quiet week",
        paragraphs: [
          "A coach runs the checklist on a Friday. Three deals are stale, so she marks one lost and sets a check-in on the other two. Next steps for the coming week look fine, except one call that needs a new time. She counts the week: no new deals, one enrolment. Her one thing for next week is to send five check-ins to past prospects.",
        ],
      },
      {
        heading: "Use it with the app",
        paragraphs: [
          "The Wakeupsales weekly review page follows the same order. It lists stale deals and the week's moves, so the first two lines are quick to run. The [weekly review guide](/guides/run-a-weekly-pipeline-review/) explains each step in more detail.",
        ],
      },
      {
        heading: "Keep the checklist short",
        paragraphs: [
          "Five lines are enough for most solo owners. If you add more, you will spend the review on bookkeeping instead of decisions. Add a line only after you have run the review for a month and found a repeated gap.",
        ],
      },
      {
        heading: "Start your first review",
        paragraphs: [
          "Choose a time this Friday and run the checklist once. You can [start on the free plan](/signup/) and run the review on your own deals. The [weekly review questions](/blog/weekly-pipeline-review-questions/) article gives more questions if you want them.",
        ],
      },
    ],
  },
  {
    slug: "lead-intake-checklist",
    title: "Lead Intake Checklist for New Inquiries: What to Capture",
    description:
      "A lead intake checklist with six fields to capture for every new inquiry, so your first reply has what it needs and the next step is clear.",
    intro:
      "A lead intake checklist lists the six things to capture for every new inquiry. Use it when a lead arrives by email, a form or a referral. With these six fields, your first reply has what it needs, and the next step is clear before you close the message.",
    tldr: [
      "Capture six fields: name and company, source, need, budget range, deadline and next step.",
      "Write the next step with a date, even if you reply the same day.",
      "Leave a field blank if the lead did not give it, and say so in the note.",
    ],
    sections: [
      {
        heading: "The six fields",
        paragraphs: [
          "Copy the list into a note, or into the first fields of a new deal. Each line is a question you would ask on a first call anyway. Asking it at intake saves a call later.",
        ],
        template:
          "Name and company:\nSource (referral, search, social or directory):\nWhat they need, in their words:\nRough budget or a range, if given:\nWhen they need it by:\nNext step, with a date:",
      },
      {
        heading: "Why the next step matters most",
        paragraphs: [
          "A lead with no next step waits in the list with no reason to move. Write the date you will reply, even if it is the same day. A next step turns an inquiry into a task you can finish.",
        ],
      },
      {
        heading: "A worked example: a referral for a bookkeeper",
        paragraphs: [
          "A former client refers a small shop owner. The referral note gives the name and the company, and the source is referral. The need is monthly bookkeeping for a shop with two staff. The budget is not given, so the field says not yet asked. The deadline is the start of the next quarter.",
          "The next step is a call on Thursday at 10:00. The deal enters the lead stage with that next step. After the call, the budget field gets a range, and the next step moves to the proposal.",
        ],
      },
      {
        heading: "What to do with missing fields",
        paragraphs: [
          "Leave a field blank if the lead did not give it, and write that you have not asked yet. A blank field reminds you to ask on the next contact. A guessed value is worse, because it looks like a fact.",
        ],
      },
      {
        heading: "Where the fields live in the app",
        paragraphs: [
          "In Wakeupsales, each deal has a title, a value, a contact with name, email, phone and company, and tasks for the next step. Anything else goes in the notes. The [pipeline setup guide](/guides/set-up-a-pipeline-for-one-person/) shows how to set the first stage for new inquiries.",
        ],
      },
      {
        heading: "Use the checklist from the first message",
        paragraphs: [
          "Run the checklist on every new lead for two weeks. Most gaps show up in the first week, and you can change the fields then. You can [start on the free plan](/signup/) and add your first leads with this checklist, or review the [plans](/pricing/).",
        ],
      },
    ],
  },
];
