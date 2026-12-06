// How-to guides. Each guide answers one task question first, then gives numbered steps with a worked example.
// Product facts used: free plan one pipeline and up to 100 open deals; Settings > Pipelines; daily list of overdue
// next steps; weekly review page; CSV export on Solo and Pro.
import type { Resource } from "./resources";

export const GUIDES: Resource[] = [
  {
    slug: "set-up-a-pipeline-for-one-person",
    title: "How to Set Up a Sales Pipeline for One Person: A Step-by-Step Guide",
    description:
      "Set up a sales pipeline for one person in an afternoon. Pick four to six stages, write a rule for each, and add a next step to every open deal.",
    intro:
      "To set up a sales pipeline for one person, pick four to six stages, write a rule for when a deal enters each one, and add a next step with a date to every open deal. The whole setup takes about an afternoon if you start with the deals you already have.",
    tldr: [
      "Write down how your last three sales actually went, step by step.",
      "Turn those steps into four to six stages, each with an entry rule.",
      "Add your open deals, then a next step with a date to each one.",
    ],
    sections: [
      {
        heading: "Step 1: Write down how a sale actually goes",
        paragraphs: [
          "Think about your last three clients. What happened first, and what happened before the money arrived? Write the steps in plain words, using the order they really happened. Use their steps, not the steps in a sales book, because your pipeline has to match your work.",
        ],
      },
      {
        heading: "Step 2: Turn the steps into stages",
        paragraphs: [
          "Each stage is a point where the deal is in a known state. Use a name that says what has happened, such as Proposal sent. Avoid names that describe a hope, such as Closing soon.",
        ],
        bullets: [
          "Pick four to six stages. Fewer stages are easier to keep up to date.",
          "Give each stage a rule: a deal enters it when something specific happens.",
          "Finish with one stage for won and one for lost, so every deal can end.",
        ],
      },
      {
        heading: "Step 3: Add the deals you already have",
        paragraphs: [
          "Put the open deals in first. For each one, set the stage by its rule, not by how you feel about it. Most people find two or three deals in the wrong stage when they check each rule against the deal's facts.",
          "In Wakeupsales, the stages are set in Settings > Pipelines. You can rename a stage or change its colour there, and existing deals keep their stage.",
        ],
      },
      {
        heading: "Step 4: Set a next step on every open deal",
        paragraphs: [
          "A next step is one action with a date. Reply to Ana by Thursday is a next step. Follow up is not, because it has no date and no clear action. Deals without a next step are the ones that go quiet.",
        ],
      },
      {
        heading: "A worked example with five deals",
        paragraphs: [
          "Priya is a copywriter with five open deals. She writes four stages: Inquiry, Proposal sent, Booked and Delivered. The rule for Proposal sent is that the proposal has left her inbox. Two deals are in Inquiry, two in Proposal sent and one in Booked.",
          "One of the Proposal sent deals has no reply. Its next step is a check-in on Monday. The Booked deal has a delivery date on the 20th in its next step. The other deals have a reply date this week. Each of the five deals now has a stage that matches its rule and a next step with a date.",
        ],
      },
      {
        heading: "Step 5: Check it once a week",
        paragraphs: [
          "Every week, read the stages from the top. Move what has changed, and add a next step to anything without one. The daily list shows overdue steps first, and the weekly review page lists deals that have not moved. Ten to fifteen minutes is enough.",
        ],
        bullets: [
          "Move deals whose rule has changed since last week",
          "Add a next step to any open deal that has none",
          "Close or drop deals that have waited past your usual time",
        ],
      },
      {
        heading: "Common mistakes to avoid",
        paragraphs: [
          "The most common mistake is too many stages. A pipeline with nine stages is hard to keep honest. The second mistake is stages that describe a meeting, not a decision. A stage should change only when the client's position changes.",
        ],
      },
      {
        heading: "Start on the free plan",
        paragraphs: [
          "The free plan gives you one pipeline and up to 100 open deals, with no trial clock. That covers most solo businesses at the start. You can [start on the free plan](/signup/) and follow these steps in one sitting, then compare the paid options on the [pricing page](/pricing/).",
        ],
      },
    ],
  },
  {
    slug: "follow-up-with-leads-you-forgot",
    title: "How to Follow Up With Leads You Forgot: A Step-by-Step Guide",
    description:
      "A simple routine that finds the leads waiting on you and gets a reply out the same day. Four steps and a worked example for solo owners.",
    intro:
      "To follow up with leads you forgot, list every open deal where the next move is yours, sort them by what you would lose, and send one short message to each. Then set the next step before you close the list. The whole routine takes less than an hour for a list of thirty open deals.",
    tldr: [
      "Find every open deal where the next move is yours.",
      "Sort by the value you would lose, largest first.",
      "Send one short message with one question, then set the next step.",
    ],
    sections: [
      {
        heading: "Step 1: Find everything that is waiting on you",
        paragraphs: [
          "List every open deal where the next thing to happen is your move. Include the deals marked as quiet. If you use a spreadsheet, sort by last contact date and read the oldest first. If you use a pipeline, open the daily list and the stale-deal view.",
        ],
      },
      {
        heading: "Step 2: Sort by what you would lose",
        paragraphs: [
          "Start with the largest deals and the ones closest to a decision. A small inquiry can wait an hour. A proposal from last week cannot. This order protects the money first and keeps the small leads moving after.",
        ],
      },
      {
        heading: "Step 3: Write one short message per lead",
        paragraphs: [
          "Mention what they asked about, and ask one question they can answer in a line. Do not apologise for the gap. A short message reads as attention, and a long apology reads as a problem. The [follow-up email templates](/templates/follow-up-email-templates/) give you a starting draft for each situation.",
        ],
        bullets: [
          "After a call: mention the problem they described, and offer a next step",
          "After a proposal: ask whether anything needs changing",
          "After silence: say you will close the file, and ask for a date",
        ],
      },
      {
        heading: "Step 4: Set the next step before you close the list",
        paragraphs: [
          "If you sent the message, the next step is the reply check: look again on Monday. If you did not reply yet, the next step is the reply itself, with today's date. A deal with a next step is on the list. A deal without one slips out of sight.",
        ],
      },
      {
        heading: "A worked example: forty minutes on a Tuesday",
        paragraphs: [
          "Tomas runs a small web agency alone. On Tuesday he finds six deals waiting on him. He sorts them: a proposal from last week, two calls from the previous fortnight, and three small inquiries. He writes the proposal follow-up first, then the two calls, then the three inquiries.",
          "Each message takes two or three minutes. He sets the next step on each deal. Two leads reply the same afternoon. The other four have a check on Monday in their next step, so they stay on the list.",
        ],
      },
      {
        heading: "How often to run the routine",
        paragraphs: [
          "Run the routine once a week, and also each morning if the daily list shows overdue steps. A weekly run catches the quiet deals. The daily list catches the steps that just came due.",
        ],
      },
      {
        heading: "Try it with the free plan",
        paragraphs: [
          "If your leads are in a spreadsheet, move the open ones into a pipeline and use the daily list. The free plan covers one pipeline and up to 100 open deals, with no trial clock. You can [start on the free plan](/signup/), then read the [weekly review guide](/guides/run-a-weekly-pipeline-review/) to keep the routine going.",
        ],
      },
    ],
  },
  {
    slug: "spot-a-stuck-deal",
    title: "How to Spot a Stuck Deal Before It Dies: A Step-by-Step Guide",
    description:
      "A deal that has not moved in your usual time is usually stuck. Find stuck deals with three checks and a one-line question to the client.",
    intro:
      "To spot a stuck deal, compare how long it has sat in its stage with how long your last few deals took, check for a next step with a date, and ask the client one clear question. A deal that is far past your usual time and has no planned action is stuck.",
    tldr: [
      "Compare time in stage with your usual time for each stage.",
      "Check that the deal has a next step, and that its date has not passed.",
      "Send one clear question that asks for a yes, no or a date.",
    ],
    sections: [
      {
        heading: "Step 1: Compare time in stage to your normal time",
        paragraphs: [
          "Look at how long your last few deals took to move from each stage. Use the deals you won and the ones you lost, because both show how long a stage usually takes. If a proposal usually gets an answer in ten days, a deal that has waited twenty days is stuck.",
          "Write your normal time for each stage in one line. It does not need to be exact. It only needs to tell you when a deal is far outside the usual range.",
        ],
      },
      {
        heading: "Step 2: Check for a next step with a date",
        paragraphs: [
          "A stuck deal often has no next step, or one with a date that already passed. Both are the same problem: nothing is planned. A next step with a future date means the deal is moving, even if it is slow.",
        ],
        bullets: [
          "No next step: the deal needs one today",
          "Next step with a passed date: move the date or send the message",
          "Next step with a future date: leave it alone until the date",
        ],
      },
      {
        heading: "Step 3: Ask one question to the client",
        paragraphs: [
          "Send a short message that asks for a yes, no or a date. For example: Is the timing still right for this, or should we pause it for now? A clear answer, even a no, is better than silence. Keep it to one question so the client can answer in a line.",
        ],
      },
      {
        heading: "A worked example with a stuck proposal",
        paragraphs: [
          "Leah has a proposal that has sat in Proposal sent for twenty-two days. Her usual time for that stage is about ten days. The deal has a next step that was due last Friday. Two of the three checks fail, so the deal is stuck.",
          "She sends one question: Would you like to go ahead in March, or should we pause until the new budget is set? The client replies the next morning with a yes and a start date. Leah moves the deal to Booked and sets the start date as the next step.",
        ],
      },
      {
        heading: "What to do with a deal that stays stuck",
        paragraphs: [
          "If the client does not reply after a second message, mark the deal lost with a short reason. A lost deal is useful information, and it clears space for the next one. Do not leave a stuck deal open for months in the hope it will move.",
        ],
      },
      {
        heading: "Where the app shows stale deals",
        paragraphs: [
          "The Wakeupsales weekly review page lists open deals with no recent activity, so you can run the three checks in one place. The daily list shows overdue next steps. Together they show most stuck deals within a few minutes.",
        ],
      },
      {
        heading: "Start checking this week",
        paragraphs: [
          "Pick your three oldest open deals and run the three checks on each. If you do not have a pipeline yet, you can [start on the free plan](/signup/) and add those deals. Use the [weekly review checklist](/templates/weekly-review-checklist/) to keep the check on your Friday list.",
        ],
      },
    ],
  },
  {
    slug: "move-from-a-spreadsheet-to-a-crm",
    title: "How to Move From a Spreadsheet to a CRM: A Step-by-Step Guide",
    description:
      "Move from a spreadsheet to a CRM without losing deals. Pick a cut-off date, add the open deals, and keep one place for live changes.",
    intro:
      "To move from a spreadsheet to a CRM, pick one cut-off date, move every deal still open on that date into the pipeline, and leave closed deals in the sheet as an archive. Then make the pipeline the only place you change a live deal. The move takes an afternoon for about thirty open deals.",
    tldr: [
      "Choose one cut-off date. Open deals on that date move to the pipeline.",
      "Add open deals by hand, with stage, value, contact and next step.",
      "After the move, change live deals only in the pipeline.",
    ],
    sections: [
      {
        heading: "Step 1: Pick the cut-off date",
        paragraphs: [
          "Choose one date. Every deal still open on that date moves to the pipeline. Deals closed before it stay in the sheet, where they serve as your record of past work. One date keeps the move clean, and it stops you from copying the same deal twice.",
        ],
      },
      {
        heading: "Step 2: Add open deals by hand",
        paragraphs: [
          "Typing thirty open deals takes about an hour, and it makes you look at each one once. That look is useful. For each deal, copy the name, the value, the stage and the next step. If a deal has no next step, write one now before you move on.",
        ],
        bullets: [
          "Name and contact: who the deal is with",
          "Value: your estimate of what the deal is worth",
          "Stage: the stage that matches its real state today",
          "Next step: one action with a date",
        ],
      },
      {
        heading: "Step 3: Set the rule for the sheet",
        paragraphs: [
          "After the cut-off, the pipeline is the only place to change a deal. Keep the sheet as the record of past work, and do not edit it for live deals. Write the rule at the top of the sheet, so you see it each time you open it.",
        ],
      },
      {
        heading: "A worked example with thirty open deals",
        paragraphs: [
          "Jonah has a sheet with 120 rows. On the first of the month, 30 deals are open. He sets that as the cut-off. He adds the 30 deals to the pipeline over an afternoon, and he finds four deals with no next step. He writes a next step for each one.",
          "The sheet keeps the other 90 rows. He never edits them, except to add a note that the deal has moved to the pipeline. In the first week, he changes two deals in the pipeline and none in the sheet.",
        ],
      },
      {
        heading: "Step 4: Export when you need the file",
        paragraphs: [
          "The CSV export gives you every deal as a file you can open in a spreadsheet. It is available on the Solo and Pro plans. Use it for a year-end report, a backup, or a copy for a bookkeeper.",
        ],
      },
      {
        heading: "What not to move",
        paragraphs: [
          "Do not move notes that have no link to a live deal. Old research, price lists and templates belong in your files, not in the pipeline. A pipeline works best when every deal in it is a real open sale.",
        ],
      },
      {
        heading: "Start the move this week",
        paragraphs: [
          "Pick the cut-off date today and count the open deals. If the count is under 100, the free plan covers them. You can [start on the free plan](/signup/) and move your deals in one sitting, then compare the [pricing page](/pricing/) options if you need more.",
        ],
      },
    ],
  },
  {
    slug: "run-a-weekly-pipeline-review",
    title: "How to Run a Weekly Pipeline Review: A Step-by-Step Guide",
    description:
      "Run a weekly pipeline review in 15 minutes with four fixed steps. Clear stale deals, check next steps, count the week and pick one task.",
    intro:
      "To run a weekly pipeline review, clear the stale deals, check the next steps for the week, count what came in and went out, then pick one task for next week. The review takes about fifteen minutes when you ask the same questions in the same order each time.",
    tldr: [
      "Clear stale deals first: move, set a next step, or mark lost.",
      "Check next steps for the next seven days and fix unrealistic dates.",
      "Count new deals and losses, then write one task for next week.",
    ],
    sections: [
      {
        heading: "Step 1: Clear the stale deals",
        paragraphs: [
          "Read every deal that has not moved in your usual time. For each one, pick one action: move it, set a next step, or mark it lost. Do not leave one without a decision. A deal left alone for another week is the one you will lose.",
        ],
      },
      {
        heading: "Step 2: Check the next steps for the week",
        paragraphs: [
          "Read the next steps due in the next seven days. Is any of them unrealistic? Move those dates now, not on the day. A date you know you will miss is a planning error, and it is better to fix it in the review.",
        ],
      },
      {
        heading: "Step 3: Count what came in and what went out",
        paragraphs: [
          "Count the new deals this week, the wins and the losses. A week with no new deals is a signal to do outreach, not a reason to feel bad. Write the three numbers in one line, so the trend is visible after a few weeks.",
        ],
      },
      {
        heading: "Step 4: Write the one thing for next week",
        paragraphs: [
          "Choose one thing that will move the pipeline most. A follow-up round, a proposal to finish or a referral to ask for are all good choices. One thing is enough, and you will finish it more often than a long list.",
        ],
      },
      {
        heading: "A worked example from start to finish",
        paragraphs: [
          "Amara runs a small consulting practice. On Friday at 14:00 she opens her pipeline. Four deals have not moved in three weeks. She moves one to scoping, sets a next step on another, and marks the last two lost with short reasons.",
          "She checks the next seven days. One next step is a proposal review on Wednesday, which she moves to Thursday because she has a client call. She counts the week: three new deals, two losses. Her task for next week is to send five follow-ups to past proposals.",
        ],
      },
      {
        heading: "Keep the review on the calendar",
        paragraphs: [
          "Put the review on your calendar as a repeating event at the same time each week. If you miss a week, do it the next time you open the list. Do not skip two weeks in a row, because the list goes stale quickly.",
        ],
      },
      {
        heading: "Run it in the app or on paper",
        paragraphs: [
          "The Wakeupsales weekly review page lists stale deals and the week's moves, so you can run the four steps in the app. The [weekly review checklist](/templates/weekly-review-checklist/) works on paper or in a note. Either way, the same four steps apply.",
        ],
      },
      {
        heading: "Start your first review",
        paragraphs: [
          "Book the first review for this Friday. You can [start on the free plan](/signup/) and run it on your own deals. The [weekly review questions](/blog/weekly-pipeline-review-questions/) article lists the questions in more detail.",
        ],
      },
    ],
  },
];
