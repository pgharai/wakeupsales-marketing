// Use-case pages. Each page names a stage set for one kind of solo business and a worked example.
// Product facts: free plan has one pipeline and up to 100 open deals; Solo $9 and Pro $19 per month, billed monthly;
// daily list of overdue next steps; weekly review page; CSV export on Solo and Pro; AI assistant via MCP on Pro.
import type { Resource } from "./resources";

export const USE_CASES: Resource[] = [
  {
    slug: "freelance-designers",
    title: "CRM for Freelance Designers: Track Inquiries and Proposals",
    description:
      "A CRM for freelance designers that tracks inquiries, proposals and booked projects, with a next step on every one. Start with a simple pipeline.",
    intro:
      "A CRM for a freelance designer is a pipeline that follows each inquiry from the first reply to the final delivery. Design work comes from referrals, a contact form and a few platforms, and most inquiries stall after the first reply. A next step on each deal shows which replies are still owed.",
    tldr: [
      "Use five stages: inquiry, call booked, proposal sent, booked and delivered.",
      "Put the project type, the budget range and the client's deadline on each deal.",
      "Use the weekly review to catch proposals that have waited two weeks.",
    ],
    sections: [
      {
        heading: "Which stages fit a design business",
        paragraphs: [
          "A design pipeline should match the decisions a client makes. Five stages cover most small design studios and solo designers. Each stage needs a rule, so you know when a deal belongs in it.",
        ],
        bullets: [
          "Inquiry: a message came in and nobody has replied yet",
          "Call booked: a discovery call is on the calendar",
          "Proposal sent: scope and price are with the client",
          "Booked: deposit received and the project has started",
          "Delivered: final files sent and the review is done",
        ],
      },
      {
        heading: "What to write on each deal",
        paragraphs: [
          "Write the project type, the rough budget and the date the client needs the work by. These three lines answer most questions you get before a call. Keep them short, so you can read the deal in ten seconds.",
          "Then add the next step with a date. Reply by Thursday, send the proposal on Monday, or chase the deposit on Friday. Each one is an action you can finish this week.",
        ],
      },
      {
        heading: "A worked example: a logo project",
        paragraphs: [
          "Maya is a freelance brand designer. A client writes on Tuesday asking for a logo and a small brand kit, with a budget of about 1,500 and a launch date in five weeks. She creates the deal in the inquiry stage, writes the three lines, and sets the next step: reply with a call time by Wednesday.",
          "The call happens on Thursday. She moves the deal to call booked, then to proposal sent after she writes the scope. The next step becomes a check-in on the following Tuesday. The client signs, and the deal moves to booked with the deposit date in the next step.",
        ],
      },
      {
        heading: "What the weekly review catches",
        paragraphs: [
          "Proposals that have sat in one stage for two weeks are the usual loss for a freelance designer. A short weekly review shows which ones to follow up before the client moves on. The Wakeupsales weekly review page lists stale deals, so you see them without searching.",
        ],
        bullets: [
          "Proposals waiting more than two weeks: send one follow-up with a question",
          "Booked projects with no delivery date: set one before the next review",
          "Inquiries with no reply: answer them first, even with a short message",
        ],
      },
      {
        heading: "Which plan to start with",
        paragraphs: [
          "The free plan gives you one pipeline and up to 100 open deals, with no trial clock. That covers most freelance designers with a steady inquiry flow. The Solo plan is $9 per month, and the Pro plan is $19 per month, billed monthly, with an AI assistant option through MCP. Check the [pricing page](/pricing/) for the full list of what each plan includes.",
        ],
      },
      {
        heading: "How to start this week",
        paragraphs: [
          "Start with the inquiries and proposals open today. Add each one with its stage, the three lines and a next step. Run the daily list for one week, and add anything that is missing. Then start the weekly review on Friday.",
          "You can [start on the free plan](/signup/) and set up the five stages in a few minutes. Use the [weekly review checklist](/templates/weekly-review-checklist/) to keep the Friday review short.",
        ],
      },
    ],
  },
  {
    slug: "consultants",
    title: "CRM for Independent Consultants: Track Long Sales Cycles",
    description:
      "A CRM for independent consultants that keeps long sales cycles visible, with notes from each meeting and a next step after each one.",
    intro:
      "A CRM for an independent consultant is a pipeline that keeps a long sales cycle visible. Consulting deals can take months, with several meetings, a proposal, a legal review and often a second round with someone new. A pipeline with notes and next steps keeps that path in front of you.",
    tldr: [
      "Use five stages: intro, scoping, proposal, negotiating and signed.",
      "Log each meeting as a short note, then set the next step with a date.",
      "Move the next-step date, not the stage, while a client is still deciding.",
    ],
    sections: [
      {
        heading: "Which stages fit a long sales cycle",
        paragraphs: [
          "Long deals need stages that mark decisions, not meetings. A stage should change only when the client's position changes. Five stages cover most consulting engagements from the first call to signature.",
        ],
        bullets: [
          "Intro: first call done and the need is confirmed",
          "Scoping: working out the problem and the deliverables",
          "Proposal: written and waiting for a decision",
          "Negotiating: terms and timing under discussion",
          "Signed: contract signed and work scheduled",
        ],
      },
      {
        heading: "Log each meeting as a short note",
        paragraphs: [
          "A short note after each call is enough. Write what the client cared about, who else is involved, and what you agreed to send. Then set the next step with a date. Three lines per call is a good limit.",
          "The notes are the memory of the deal. When a client returns after two months, you read the notes and pick up the thread without asking them to repeat the story.",
        ],
      },
      {
        heading: "A worked example: a six-month engagement",
        paragraphs: [
          "A strategy consultant has a deal in scoping. After the second call, the client asks for a smaller first phase. She writes the change in the note, lowers the deal value to match the smaller scope, and sets the next step: send the revised scope by Tuesday.",
          "The proposal goes out in week eight. The client delays for three weeks. She keeps the stage at proposal and moves the next-step date to the week the client said they would decide. When the client signs in month six, the deal moves to signed, and the notes show the full path in under a minute.",
        ],
      },
      {
        heading: "Deals that go quiet",
        paragraphs: [
          "Long deals often go quiet for weeks without anyone deciding no. A deal that has not moved in your usual time is worth a message. Set a next step for that day, so it shows up in the morning list.",
        ],
        bullets: [
          "After a proposal with no reply for two weeks: send one question about the scope",
          "After a delay the client gave you: set the date they named as the next step",
          "After three months with no answer: close the deal with a short reason",
        ],
      },
      {
        heading: "What a consultant does not need to track",
        paragraphs: [
          "Skip any field you do not read before a call or a proposal. Lead scores, long pain-point lists and source tags that you never filter by add upkeep without helping the next decision.",
        ],
      },
      {
        heading: "Which plan to start with",
        paragraphs: [
          "The free plan gives one pipeline and up to 100 open deals, with no trial clock. That is enough for most consultants with a handful of long deals. The Solo plan is $9 per month, and the Pro plan is $19 per month, billed monthly. Compare the options on the [pricing page](/pricing/).",
        ],
      },
      {
        heading: "How to start this month",
        paragraphs: [
          "Add your open deals with their stage and their next step. Write one note for each past call that still matters. Then run the daily list for two weeks. You can [start on the free plan](/signup/) and build the pipeline in an afternoon.",
        ],
      },
    ],
  },
  {
    slug: "photographers",
    title: "CRM for Freelance Photographers: Track Shoots and Quotes",
    description:
      "A CRM for freelance photographers that tracks shoot inquiries, quotes and booked sessions, with the shoot date on each deal and a next step.",
    intro:
      "A CRM for a freelance photographer is a pipeline that follows each inquiry, quote and booked session. Bookings have a date that does not move, so the pipeline needs to show which inquiries are still open before the calendar fills. It also needs to show which sessions still need a delivery date.",
    tldr: [
      "Use five stages: enquiry, quote sent, booked, shot and delivered.",
      "Put the shoot date in the next step, so it appears on the daily list.",
      "Set a next step on every quote, because many quotes stop after one email.",
    ],
    sections: [
      {
        heading: "Which stages fit a booking business",
        paragraphs: [
          "A photography pipeline follows the booking, not the creative work. Each stage ends when the client has made a decision or the session has happened. Five stages cover most wedding, portrait and event work.",
        ],
        bullets: [
          "Enquiry: asked about a date or a package",
          "Quote sent: price and package are with the client",
          "Booked: deposit received and the date is held",
          "Shot: session done and edits in progress",
          "Delivered: gallery sent and the balance settled",
        ],
      },
      {
        heading: "Put the shoot date in the next step",
        paragraphs: [
          "Write the shoot date in the next step on each booked deal. The next step can be a reminder to confirm the location the day before, or to send the gallery two days after the shoot. Both are actions with dates, and both show up on the daily list.",
        ],
      },
      {
        heading: "A worked example: a portrait session",
        paragraphs: [
          "Sam is a portrait photographer. An enquiry comes in for a family session on the 14th of the month. He creates the deal, sets the stage to enquiry and writes the next step: send the package sheet today. The client picks the package, so he moves the deal to quote sent with a next step to chase the deposit in three days.",
          "The deposit arrives. He moves the deal to booked and writes the shoot date, the 14th, in the next step. The session happens, and the deal moves to shot. The next step becomes: send the gallery by the 18th. When the gallery is sent and the balance is paid, the deal moves to delivered.",
        ],
      },
      {
        heading: "Quotes that stop at the first reply",
        paragraphs: [
          "Many quotes stop after one email. A next step on each quote, with a date, makes the follow-up happen on time. A quote without a next step has no reason to move in the list.",
        ],
        bullets: [
          "Quote with no reply after three days: send one short check-in",
          "Quote with a deposit date: set that date as the next step",
          "Quote with no answer after two weeks: mark it lost with a reason",
        ],
      },
      {
        heading: "What to export at the end of the year",
        paragraphs: [
          "The CSV export gives you every deal as a file you can open in a spreadsheet. It is available on the Solo and Pro plans. Use it for a tax summary, a year-end review of bookings, or a backup of your client list.",
        ],
      },
      {
        heading: "Which plan to start with",
        paragraphs: [
          "The free plan gives one pipeline and up to 100 open deals, with no trial clock. That covers a studio with a steady flow of enquiries. The Solo plan is $9 per month and the Pro plan is $19 per month, billed monthly. The [pricing page](/pricing/) lists what each plan includes.",
        ],
      },
      {
        heading: "How to start before the next booking",
        paragraphs: [
          "Add the booked sessions first, with their dates in the next step. Then add the open quotes, each with a next step. You can [start on the free plan](/signup/) and see the next two weeks of shoots on the daily list.",
        ],
      },
    ],
  },
  {
    slug: "bookkeepers",
    title: "CRM for Solo Bookkeepers: Follow Up and Renew Clients",
    description:
      "A CRM for solo bookkeepers that follows up prospective clients, tracks onboarding and keeps renewal and review dates visible on one list.",
    intro:
      "A CRM for a solo bookkeeper is a pipeline that follows prospects through onboarding and keeps active clients on the same list. A bookkeeping practice grows through referrals and a few direct inquiries. Most revenue sits in ongoing clients, so the pipeline also shows when a client is due for a review or a renewal.",
    tldr: [
      "Use five stages: lead, discovery, proposal, onboarding and active.",
      "Set a next step on each active client for the next review date.",
      "Keep the notes short: software used, filing deadlines and one thing to remember.",
    ],
    sections: [
      {
        heading: "Which stages fit a bookkeeping practice",
        paragraphs: [
          "A bookkeeping pipeline has two halves. The first half is winning the client. The second half is keeping them. The stages below cover both, so the active clients stay visible after onboarding.",
        ],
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
          "Set a next step on each active client for the next review date. That puts renewals on the same list as new inquiries, so nothing waits for a reminder in your head. When the review is done, write the next review date as the new next step.",
        ],
      },
      {
        heading: "A worked example: a quarterly review",
        paragraphs: [
          "A bookkeeper has twelve active clients. Each one has a quarterly review. On the day a review ends, she writes the next review date in the next step of that client's deal. In the first week of the quarter, the daily list shows the three clients due that week, and she handles them in order.",
          "A new prospect arrives in the same week. She adds the deal in the lead stage, writes the software they use, and sets a discovery call as the next step. Both the review and the call sit in one list, so neither is forgotten.",
        ],
      },
      {
        heading: "Keep the notes short",
        paragraphs: [
          "Write down the software the client uses, the filing deadlines and anything they asked you not to forget. Those three lines save a call later. Longer notes can go in your own files, with a link to the deal.",
        ],
        bullets: [
          "Software: the accounting package and the bank feeds in use",
          "Deadlines: the filing dates that matter this year",
          "One thing: a request they asked you to remember",
        ],
      },
      {
        heading: "Which plan to start with",
        paragraphs: [
          "The free plan gives one pipeline and up to 100 open deals, with no trial clock. A solo bookkeeper with a stable client list often fits within that limit. The Solo plan is $9 per month and the Pro plan is $19 per month, billed monthly, and the [pricing page](/pricing/) lists the details.",
        ],
      },
      {
        heading: "How to start this month",
        paragraphs: [
          "Add your active clients first, each with a next review date. Then add prospects with a next step. Run the daily list for two weeks to confirm the dates are right. You can [start on the free plan](/signup/) and build the list in an afternoon.",
        ],
      },
    ],
  },
  {
    slug: "coaches",
    title: "CRM for Solo Coaches: Track Calls, Enrolments and Check-Ins",
    description:
      "A CRM for solo coaches that tracks discovery calls, enrolments and check-ins, with a next step after each conversation and session.",
    intro:
      "A CRM for a solo coach is a pipeline that follows prospects from the first call to enrolment, then keeps enrolled clients on the list for check-ins. Coaching sells through conversations. A prospect might take three calls before they enrol, and a client needs regular check-ins afterwards.",
    tldr: [
      "Use five stages: applied, discovery call, offer sent, enrolled and check-in.",
      "After each call, write one line on what they want and one line on what you offered.",
      "Set a next step with a date for every prospect who goes quiet after a call.",
    ],
    sections: [
      {
        heading: "Which stages fit a coaching business",
        paragraphs: [
          "Coaching pipelines should mark the commitments a prospect makes. Each stage describes what the person has done, not what you hope they will do. Five stages cover most group and one-to-one programs.",
        ],
        bullets: [
          "Applied: filled in the form or sent a message",
          "Discovery call: call booked or done",
          "Offer sent: program and price shared",
          "Enrolled: payment received and start date set",
          "Check-in: active client with the next session on the calendar",
        ],
      },
      {
        heading: "After every call",
        paragraphs: [
          "Write one line about what they want to change, and one line on what you offered. Then set the next step: send the offer, book the second call or confirm the start date. Those three actions cover most of the work after a call.",
        ],
      },
      {
        heading: "A worked example: three calls to enrolment",
        paragraphs: [
          "A career coach talks with a prospect on the first call. The prospect wants a clearer plan for a job change. She writes both lines in the note and sets the next step: send a short overview by Thursday.",
          "The second call happens. The prospect asks about the price and the schedule. The coach moves the deal to offer sent and sets a check-in for the following Monday. The prospect does not reply that week. The daily list shows the overdue step, so the coach sends one short message with a question.",
          "The prospect replies, and the third call sets the start date. The deal moves to enrolled, and the start date becomes the next step. The client moves to check-in after the first session.",
        ],
      },
      {
        heading: "Quiet prospects",
        paragraphs: [
          "A prospect who went quiet after a call is not a no. A next step with a date for a short check-in message gives the conversation a real chance. Keep the message to one question that they can answer in a line.",
        ],
        bullets: [
          "After one call with no reply: send a check-in in three days",
          "After an offer with no reply: send one question about the program",
          "After three weeks with no reply: close the deal and note the reason",
        ],
      },
      {
        heading: "Check-ins for enrolled clients",
        paragraphs: [
          "Once a client enrols, the next step becomes the next session. Write the session date as the next step, and move it after each session. The date in the next step is what puts the session on your daily list.",
        ],
      },
      {
        heading: "Which plan to start with",
        paragraphs: [
          "The free plan gives one pipeline and up to 100 open deals, with no trial clock. That fits a coach with a steady flow of prospects. The Solo plan is $9 per month and the Pro plan is $19 per month, billed monthly. On Pro, an AI assistant can read your pipeline through MCP. See the [pricing page](/pricing/) for details.",
        ],
      },
      {
        heading: "How to start this week",
        paragraphs: [
          "Add the prospects you spoke with this month, with their stage and next step. Then add your enrolled clients, each with the next session date. You can [start on the free plan](/signup/) and run the daily list for the first week.",
        ],
      },
    ],
  },
];
