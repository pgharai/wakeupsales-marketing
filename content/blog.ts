// Blog posts for Wakeupsales. Listicles first, then articles.
// Rules: no em dashes, no invented quotes or statistics, competitor facts only from content/competitors.ts,
// anything unverified says "To verify". Prices and limits are copied from the pricing pages checked on 2026-12-06.

export type Block =
  | { t: "answer"; x: string }
  | { t: "p"; x: string }
  | { t: "h2"; x: string }
  | { t: "h3"; x: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "visual"; kind: "board" | "next" | "assistant" | "search"; caption: string };

export type BlogFaq = { q: string; a: string };

export type BlogPost = {
  slug: string;
  kind: "listicle" | "article";
  title: string;
  metaTitle: string;
  description: string; // meta description, 120 to 160 characters
  excerpt: string;
  category: string;
  date: string; // ISO date
  author: string;
  readMinutes: number;
  tldr: string[];
  body: Block[];
  faq: BlogFaq[];
};

export const BLOG_AUTHOR = "Wakeupsales team";
export const BLOG_DATE = "2026-12-06";

export const POSTS: BlogPost[] = [
  // ---------- Listicles ----------
  {
    slug: "free-crm-options-for-solo-business",
    kind: "listicle",
    title: "Free CRM Options for a Solo Business: 7 Compared in 2026",
    metaTitle: "7 Free CRM Options for Solo Businesses (2026)",
    description:
      "Compare seven free CRM options for a solo business, with the user, contact and record limits each free plan sets. Prices and limits checked on 2026-12-06.",
    excerpt: "Seven free CRM plans, what each one limits, and which one fits a single person with a small pipeline.",
    category: "Tools",
    date: BLOG_DATE,
    author: BLOG_AUTHOR,
    readMinutes: 7,
    tldr: [
      "[Wakeupsales](https://wakeupsales.com): one pipeline and up to 100 open deals, with no trial clock.",
      "[HubSpot CRM](https://www.hubspot.com/products/crm): free for up to 2 users and 1,000 contacts.",
      "[Bigin by Zoho CRM](https://www.bigin.com): free for one user and 500 records.",
      "[Flowlu](https://www.flowlu.com): free for a two-user workspace, with no expiration listed.",
      "[BigContacts](https://www.bigcontacts.com): free for one user and up to 100 contacts.",
      "[Notion](https://www.notion.com): free with a limited number of blocks.",
      "[Airtable](https://airtable.com): free, but the page does not state the record or base limits. To verify.",
    ],
    body: [
      {
        t: "answer",
        x: "The best free CRM for one person depends on which limit you will hit first. HubSpot gives the most contacts on its free plan. Bigin and BigContacts stop at one user. Wakeupsales gives one pipeline and up to 100 open deals, with a next step on every deal. Check each pricing page before you sign up.",
      },
      {
        t: "p",
        x: "Most solo owners need three things from a free plan: a pipeline, a clear next step for each deal, and room to grow. Free plans rarely give you all three. The list below orders the tools by what each free plan gives you on day one.",
      },
      {
        t: "p",
        x: "Before you compare the numbers, define the terms. A user is a person who can log in. A contact is a person or company you keep in the tool. A deal is one sale in your pipeline, with a value and a stage. Vendors count these differently, so a 100-deal limit and a 100-contact limit are not the same thing.",
      },
      { t: "h2", x: "1. Wakeupsales" },
      {
        t: "p",
        x: "The free plan has one pipeline and up to 100 open deals. There is no trial clock, so the plan does not expire while you work. Every deal shows its next step, and the daily list shows which steps are overdue.",
      },
      { t: "p", x: "Watch out: the free plan has one pipeline. If you run two separate sales lines, one pipeline has to hold both." },
      { t: "h2", x: "2. HubSpot CRM" },
      {
        t: "p",
        x: "HubSpot's free CRM covers up to 2 users and 1,000 contacts. That is the highest contact limit stated on this list. It makes HubSpot a strong pick if your list of people is large, or if you may add a second user.",
      },
      {
        t: "p",
        x: "Watch out: HubSpot is a sales and marketing suite. Setting up deal stages, tasks and workflows takes more steps than a one-person pipeline needs, so expect more setup before your first deal.",
      },
      { t: "h2", x: "3. Bigin by Zoho CRM" },
      {
        t: "p",
        x: "Bigin's free plan covers one user and 500 records. It is a good fit if you already use other Zoho apps, because Bigin connects to them. A single user keeps the free plan simple.",
      },
      { t: "p", x: "Watch out: the free plan is for one user. A second person needs a paid plan, and the paid plans are priced per user." },
      { t: "h2", x: "4. Flowlu" },
      {
        t: "p",
        x: "Flowlu's free workspace covers two users, and its pricing page describes it as always free with no expiration. It also bundles projects and documents with the CRM, so it suits a two-person team that wants one tool for all of it.",
      },
      {
        t: "p",
        x: "Watch out: if you only want a CRM, the project and document tools add setup you may never use.",
      },
      { t: "h2", x: "5. BigContacts" },
      {
        t: "p",
        x: "BigContacts is free for one user with up to 100 contacts. It fits a solo owner with a list of people to email often, such as a newsletter or past clients who need follow-ups.",
      },
      {
        t: "p",
        x: "Watch out: the free plan counts contacts, not deals. A long client list reaches the 100-contact limit quickly, even if you have only a few open deals.",
      },
      { t: "h2", x: "6. Notion" },
      {
        t: "p",
        x: "Notion's free plan lets you build a CRM from a database template, and you keep notes, documents and deals in one place. If your client files already live in Notion, the deals can sit next to them.",
      },
      {
        t: "p",
        x: "Watch out: the free plan has a limit on blocks. You also build and maintain the deal database yourself, so the setup and upkeep are yours.",
      },
      { t: "h2", x: "7. Airtable" },
      {
        t: "p",
        x: "Airtable has a free plan. Its pricing page does not state the record or base limits, so we have not confirmed them. Check them on the live page before you rely on the plan.",
      },
      {
        t: "p",
        x: "Watch out: you build the CRM yourself from views, fields and automations. That gives you control, and it also gives you more to maintain.",
      },
      { t: "h2", x: "How to pick one" },
      {
        t: "p",
        x: "Vendors count limits differently, so check what each one counts as a contact, a record or a deal. Start with the limit you will hit first. If you have more than 100 open deals, the Wakeupsales free plan is too small. If you have more than 100 contacts and only one user, BigContacts is too small. If you want a team later, check the per-user prices before you pick.",
      },
      {
        t: "p",
        x: "Use a short test. Take your current list, count the open deals, count the people you keep in touch with, and count the users who need access. Then find the free plan where all three numbers fit. Run it for two weeks before you move your full pipeline.",
      },
      { t: "visual", kind: "board", caption: "The Wakeupsales pipeline board, with sample deals." },
      {
        t: "p",
        x: "If the free plan fits, start there. Move to a paid plan only when a real limit blocks your work. You can compare the paid options on the [pricing page](/pricing/), and you can start on the free plan by selecting [Start on the free plan](/signup/).",
      },
    ],
    faq: [
      {
        q: "Is there a free CRM with no trial clock?",
        a: "Wakeupsales has a free plan with one pipeline, up to 100 open deals and no trial clock. Other free plans on this list have their own limits, so check each one before you choose.",
      },
      {
        q: "Which free CRM has the most contacts?",
        a: "HubSpot's free CRM lists up to 2 users and 1,000 contacts on its pricing page. That is the highest contact limit stated on this list.",
      },
      {
        q: "Can I use a free CRM with a team?",
        a: "It depends on the plan. HubSpot allows 2 users on its free plan, and Flowlu allows 2 users. Bigin and BigContacts allow one user on their free plans.",
      },
      {
        q: "Are these prices current?",
        a: "The figures were checked on 2026-12-06 from each vendor's pricing page. Vendors change plans, so check the live page before you buy.",
      },
    ],
  },
  {
    slug: "crm-too-big-for-one-person",
    kind: "listicle",
    title: "CRM for One Person: 5 Signs Your Setup Is Too Big",
    metaTitle: "CRM for One Person: 5 Signs It Is Too Big",
    description:
      "A CRM for one person can get too heavy. Five signs show when your setup has too many fields, stages and tools, and how to simplify it.",
    excerpt: "If you spend more time updating your CRM than working deals, these five signs show the setup is too heavy.",
    category: "Workflow",
    date: BLOG_DATE,
    author: BLOG_AUTHOR,
    readMinutes: 6,
    tldr: [
      "You set up more fields than you fill in.",
      "You spend more time on the tool than on clients.",
      "You check three places to find one client's status.",
      "You keep stages that no deal has reached in months.",
      "You stopped opening the CRM during the week.",
    ],
    body: [
      {
        t: "answer",
        x: "A CRM for one person is too big when updating it takes more time than working your deals. Five signs show this. Each one has a simple fix that cuts the setup down to one pipeline, a next step on each deal, and a short weekly review.",
      },
      {
        t: "p",
        x: "Most CRMs are built for sales teams with managers, reports and handoffs. You are one person. You need a list of what to do next, not a system built for a department. When the tool starts to ask more of you than it gives back, the setup has grown too big.",
      },
      {
        t: "p",
        x: "The five signs below are easy to check in ten minutes. Read each one, mark the ones that match, and apply the fix that goes with it. You do not need to change everything at once.",
      },
      { t: "h2", x: "1. You set up more fields than you fill in" },
      {
        t: "p",
        x: "If half your custom fields are empty, the setup is too big. Open your contact and deal records and look at each field. Delete the ones you have not read in the last month.",
      },
      {
        t: "p",
        x: "Keep the fields you read before a call: the contact's name, the deal value and the next step. Everything else can live in a short note. A note takes seconds to write, and it does not ask you to choose from a list.",
      },
      { t: "h2", x: "2. You spend more time on the tool than on clients" },
      {
        t: "p",
        x: "Count the minutes you spent in the CRM last week. Include the time you spent fixing records, moving cards and filling forms. If that number is bigger than the time you spent on calls and follow-ups, the tool is taking your work time.",
      },
      {
        t: "p",
        x: "A useful rule is to keep CRM time under 15 minutes a day for a solo pipeline. If you go over that, look for the fields, stages and reports you update but never use.",
      },
      { t: "h2", x: "3. You check three places to find one client's status" },
      {
        t: "p",
        x: "A CRM should be the one place with the status of each client. If you also check a spreadsheet and an inbox to know where a deal stands, the CRM is not doing its job. Move the status into the deal, then stop updating the other two places.",
      },
      {
        t: "p",
        x: "Start with the client you talk to most often. Make the CRM the only place you update that client for two weeks. If you still check the inbox for the status, add the missing note to the deal, not to a spreadsheet.",
      },
      { t: "h2", x: "4. You keep stages no deal has reached" },
      {
        t: "p",
        x: "Stages are for deals that move. If a stage has not held a deal in three months, merge it into the stage before it. In the Wakeupsales app, you change stages in Settings > Pipelines. Other tools have a similar setting for pipelines or boards.",
      },
      {
        t: "p",
        x: "A good test for a stage is to ask what decision the deal has reached when it enters the stage. If you cannot name the decision, the stage is probably a meeting, not a stage.",
      },
      { t: "h2", x: "5. You stopped opening it during the week" },
      {
        t: "p",
        x: "A CRM you stop opening is too heavy, even if it is free. Start with a short daily list of overdue next steps. Open the tool for that list, handle what is due, and close it. Ten minutes a day is enough for most solo pipelines.",
      },
      { t: "visual", kind: "next", caption: "The daily next-step list, with overdue items at the top." },
      { t: "h2", x: "What a smaller setup looks like" },
      {
        t: "p",
        x: "A smaller setup has four parts. Each part is easy to check, and none of them needs a manager to maintain it.",
      },
      {
        t: "ul",
        items: [
          "One pipeline with four to six stages.",
          "A next step and a date on every open deal.",
          "A short weekly review of about fifteen minutes.",
          "Notes in the deal, not in a second document.",
        ],
      },
      {
        t: "p",
        x: "Start by deleting the fields you never read. Then check your stages. Leave the rest of the setup alone until you have used the smaller version for a month. Most people find they want fewer things, not more.",
      },
      {
        t: "p",
        x: "If you want a clear first step, read the [pipeline setup guide](/guides/set-up-a-pipeline-for-one-person/) and rebuild your pipeline with four stages. You can start on the [free plan](/signup/) with one pipeline and up to 100 open deals.",
      },
    ],
    faq: [
      {
        q: "How many fields does a solo CRM need?",
        a: "Keep the fields you use before every call. For most solo owners that is the contact's name, the deal value, the next step and a note.",
      },
      {
        q: "How many pipeline stages should I have?",
        a: "Four to six is enough for most solo businesses. Add a stage only when a real deal waits in one place for a while.",
      },
      {
        q: "What if I already have a big CRM setup?",
        a: "Export the deals you still work on, then rebuild a smaller pipeline. Keep the old data in a file you can search.",
      },
    ],
  },
  {
    slug: "crm-tools-for-a-team-of-three",
    kind: "listicle",
    title: "CRM Tools for a Team of Two or Three, With Prices",
    metaTitle: "5 CRM Tools for a Team of 2 or 3, With Prices",
    description:
      "Five CRM tools for a team of two or three, with the listed per-user prices from each vendor's pricing page, checked on 2026-12-06. Compare before you buy.",
    excerpt: "Per-user prices for five CRM tools, and what each one is built for when two or three people share the work.",
    category: "Tools",
    date: BLOG_DATE,
    author: BLOG_AUTHOR,
    readMinutes: 7,
    tldr: [
      "[Notion](https://www.notion.com): Plus from $10 per seat per month, Business from $20 per seat per month.",
      "[Airtable](https://airtable.com): Team from $20 per user per month, billed annually.",
      "[Folk](https://www.folk.app): Standard from $24 per user per month, shown with annual billing.",
      "[Flowlu](https://www.flowlu.com): Essential from $9 per user per month, billed yearly.",
      "[HubSpot CRM](https://www.hubspot.com/pricing/crm): Starter from $7 per seat per month with annual payment.",
    ],
    body: [
      {
        t: "answer",
        x: "CRM tools for a team of two or three differ mostly in price per user. The lowest listed starting prices come from HubSpot Starter and Flowlu. Folk's Standard plan has the highest starting price on this list, and it has no free plan. Check whether each price is for monthly or yearly billing before you compare.",
      },
      {
        t: "p",
        x: "Every price below is what the vendor's pricing page listed on 2026-12-06. Prices change, so confirm the live price before you buy. The notes under each tool say what it is built for, so you can match the tool to how your team works.",
      },
      {
        t: "h2", x: "How to read per-user and per-seat prices",
      },
      {
        t: "p",
        x: "A per-user price means you pay for each person who logs in. A per-seat price means the same thing with a different name. For a team of three, a price of $20 per user per month costs $60 per month before any other fees.",
      },
      {
        t: "p",
        x: "Billing period matters as much as the price. A plan billed yearly often shows a lower monthly figure. Compare the same billing period on every tool, or you will compare the wrong numbers.",
      },
      { t: "h2", x: "Notion" },
      {
        t: "p",
        x: "Notion's Plus plan is $10 per seat per month. Business is $20 per seat per month, and the page labels it recommended. Yearly billing is offered at a discount.",
      },
      {
        t: "p",
        x: "Good for: a team that already keeps notes and documents in Notion. Watch out: you build the deal database yourself, so the setup and the upkeep are shared work.",
      },
      { t: "h2", x: "Airtable" },
      {
        t: "p",
        x: "Airtable's Team plan is $20 per user per month, billed annually. Its Business plan is $45 per user per month, billed annually. Monthly prices are not stated on the page, so we have not compared monthly figures.",
      },
      {
        t: "p",
        x: "Good for: a team that wants linked tables for clients, projects and invoices. Watch out: a CRM built from scratch takes setup time before the first deal goes in.",
      },
      { t: "h2", x: "Folk" },
      {
        t: "p",
        x: "Folk's Standard plan is $24 per user per month, shown with annual billing. Premium is $48 and Enterprise is $80, with annual billing only. Every plan starts with a 14-day trial, and the page lists no free plan.",
      },
      {
        t: "p",
        x: "Good for: teams that track relationships and contact groups. Watch out: at $24 per user, a team of three pays $72 per month on the listed rate. That is the highest starting cost on this list.",
      },
      { t: "h2", x: "Flowlu" },
      {
        t: "p",
        x: "Flowlu's Essential plan is $9 per user per month billed yearly, or $12 billed monthly. Advanced is $17 yearly, and Ultimate is $24 yearly. Its free workspace covers two users.",
      },
      {
        t: "p",
        x: "Good for: a two-person team that wants CRM, projects and documents together. Watch out: you pay for project tools even if you do not use them.",
      },
      { t: "h2", x: "HubSpot CRM" },
      {
        t: "p",
        x: "HubSpot's Starter plan starts at $7 per seat per month with annual payment. The normal price is $20 per seat per month. The free plan covers up to 2 users and 1,000 contacts.",
      },
      {
        t: "p",
        x: "Good for: a team that expects to add marketing tools later. Watch out: the suite has more features than a two-person sales pipeline needs, so expect more setup.",
      },
      { t: "h2", x: "A worked example for a team of three" },
      {
        t: "p",
        x: "Take a team of three with one shared pipeline. Compare the yearly cost for three users at each listed starting rate, billed as the page shows it.",
      },
      {
        t: "ul",
        items: [
          "Flowlu Essential at $9 per user per month, billed yearly: $9 × 3 × 12 = $324 a year.",
          "HubSpot Starter at $7 per seat per month, annual payment: $7 × 3 × 12 = $252 a year.",
          "Airtable Team at $20 per user per month, billed annually: $20 × 3 × 12 = $720 a year.",
          "Folk Standard at $24 per user per month, shown with annual billing: $24 × 3 × 12 = $864 a year.",
        ],
      },
      {
        t: "p",
        x: "On these listed starting rates, the spread for three people is $612 a year between HubSpot Starter and Folk Standard. The rates are starting prices, so check whether your team needs a higher plan before you decide.",
      },
      { t: "h2", x: "Where Wakeupsales fits" },
      {
        t: "p",
        x: "Wakeupsales is built for one person or a team of up to three. The Solo plan is $9 per month and the Pro plan is $19 per month, billed monthly. Pro includes access for an AI assistant through MCP. Check the [pricing page](/pricing/) for what each plan includes before you pick a team plan.",
      },
      { t: "visual", kind: "board", caption: "A pipeline board for a two-person team, with sample deals." },
      {
        t: "p",
        x: "Pick the tool that fits your team's work, then run it for two weeks with real deals. If you want to test a shared pipeline first, [start on the free plan](/signup/). Then see how the board feels with your own clients.",
      },
    ],
    faq: [
      {
        q: "What is the cheapest CRM for two people?",
        a: "On the prices checked on 2026-12-06, Flowlu's Essential plan starts at $9 per user per month billed yearly. HubSpot's Starter plan starts at $7 per seat per month with annual payment. Check both pricing pages for current terms.",
      },
      {
        q: "Why do the prices look different?",
        a: "Each vendor bills differently. Some show annual prices, some show monthly prices, and some show both. Compare the same billing period before you decide.",
      },
      {
        q: "Does Folk have a free plan?",
        a: "The Folk pricing page lists no free plan. It offers a 14-day free trial on every plan.",
      },
    ],
  },
  {
    slug: "follow-up-emails-that-get-replies",
    kind: "listicle",
    title: "Follow-Up Emails That Get Replies From Quiet Leads: 5 Examples",
    metaTitle: "5 Follow-Up Emails That Get Replies (2026)",
    description:
      "Five short follow-up emails for quiet leads, each with a sample message and why it works. Copy them, change the details, and send one today.",
    excerpt: "Five short follow-up emails for a lead who went quiet, with the reason each one makes a reply easy.",
    category: "Follow-up",
    date: BLOG_DATE,
    author: BLOG_AUTHOR,
    readMinutes: 6,
    tldr: [
      "A short check-in that asks one question.",
      "A reminder that offers a choice of two times.",
      "A message that names the next step you agreed.",
      "A last note that says you will close the file.",
      "A value note that shares one useful fact about their problem.",
    ],
    body: [
      {
        t: "answer",
        x: "Follow-up emails get a reply when they ask one easy question and give the lead a way to say no. Use the five emails below. Change the names and details, then send the one that fits the lead's last message.",
      },
      {
        t: "p",
        x: "Most quiet leads did not say no. They are busy, or they lost the thread. A short message with one question gets an answer faster than a long recap of the whole proposal.",
      },
      {
        t: "p",
        x: "Each email below is sample text you can copy. Replace the square-bracket parts with the details from your own conversation. Do not send a placeholder. If a detail is missing, delete that sentence.",
      },
      { t: "h2", x: "1. The one-question check-in" },
      {
        t: "p",
        x: "Use this one after a first call or a proposal. Keep it under three sentences, so the lead can read it on a phone in one pass.",
      },
      {
        t: "ul",
        items: [
          "Subject: Still on for the proposal?",
          "Hi [first name], I wanted to check whether the proposal still fits your budget. If it does, I can send the final version on Thursday. If not, tell me what changed.",
        ],
      },
      { t: "p", x: "Why it works: the lead can answer with one word, and the date gives them a reason to reply this week." },
      { t: "h2", x: "2. The two-times reminder" },
      {
        t: "p",
        x: "Use this one when you need a meeting. Offering two specific times turns an open question into a simple choice.",
      },
      {
        t: "ul",
        items: [
          "Subject: Two times for a 20-minute call?",
          "Hi [first name], I can do Tuesday at 10:00 or Wednesday at 14:00. Which one suits you? If neither works, reply with a time that does.",
        ],
      },
      { t: "p", x: "Why it works: a choice is easier to answer than an open question. The short call length lowers the cost of saying yes." },
      { t: "h2", x: "3. The agreed next step" },
      {
        t: "p",
        x: "Use this one when the lead already agreed to do something. It points back to their own yes, which makes the reply feel like a follow-through rather than a favor.",
      },
      {
        t: "ul",
        items: [
          "Subject: The next step we agreed",
          "Hi [first name], last time we agreed that you would send the brand guide. Could you send it by Friday, so I can start the draft the following week?",
        ],
      },
      { t: "p", x: "Why it works: it points to a step they already said yes to, and the deadline is specific." },
      { t: "h2", x: "4. The closing note" },
      {
        t: "p",
        x: "Use this one after two or three tries with a gap of about a week between them. It gives the lead a clear choice, and it closes the loop without sounding angry.",
      },
      {
        t: "ul",
        items: [
          "Subject: Closing your file for now",
          "Hi [first name], I have not heard back, so I will close your file for now. If the timing changes, reply to this email and we can pick it up again.",
        ],
      },
      { t: "p", x: "Why it works: it often gets the reply you were waiting for, and it keeps the door open for later." },
      { t: "h2", x: "5. The useful-fact note" },
      {
        t: "p",
        x: "Use this one when you have a true, relevant fact to share. It gives value before it asks for anything. Only send facts you know are correct, and link to the source when you can.",
      },
      {
        t: "ul",
        items: [
          "Subject: A quick idea for [their problem]",
          "Hi [first name], I thought of your question about [topic]. One thing that helped another client was [one specific step]. Happy to share how it worked if it is useful.",
        ],
      },
      { t: "p", x: "Why it works: the lead gets something useful even if they do not reply." },
      { t: "h2", x: "When to send which one" },
      {
        t: "p",
        x: "Send the one-question check-in first. Use the two-times reminder when you need a meeting. Use the agreed-next-step note when the lead owes you something. Finish with the closing note after the last try.",
      },
      {
        t: "p",
        x: "A simple rhythm works well: day one, the check-in; day four, the two-times reminder; day nine, the useful-fact note; day sixteen, the closing note. Adjust the days to match your sales cycle.",
      },
      { t: "visual", kind: "next", caption: "The daily list that shows which leads need a follow-up today." },
      { t: "h2", x: "How to keep track of the follow-ups" },
      {
        t: "p",
        x: "Write the date of the next follow-up on the deal before you send the email. Then the daily list will show the task when it is due. If you do not write the date, the lead slips out of your plan.",
      },
      {
        t: "p",
        x: "If you want the daily list and the next-step dates in one place, the Wakeupsales app shows overdue next steps first. You can [start on the free plan](/signup/) and add the next step to each lead you are following up.",
      },
    ],
    faq: [
      {
        q: "How many follow-ups should I send?",
        a: "Three is a good limit for most leads. Space them out, and stop after the last one if you still get no reply.",
      },
      {
        q: "How long should a follow-up be?",
        a: "Keep it under five sentences. One question gets more replies than a long message.",
      },
      {
        q: "Should I follow up by phone?",
        a: "Use email first. Call only when the lead gave you a phone number and asked you to call.",
      },
    ],
  },
  {
    slug: "weekly-pipeline-review-questions",
    kind: "listicle",
    title: "Weekly Pipeline Review: 7 Questions to Ask Each Week",
    metaTitle: "7 Questions for a Weekly Pipeline Review",
    description:
      "Seven questions for a 15-minute weekly pipeline review, so you clear stale deals, plan follow-ups and pick one outreach task. Use them each Friday.",
    excerpt: "Seven questions that take fifteen minutes and show you which deals to move, close or drop this week.",
    category: "Workflow",
    date: BLOG_DATE,
    author: BLOG_AUTHOR,
    readMinutes: 6,
    tldr: [
      "Which deals have no next step?",
      "Which deals have sat in one stage the longest?",
      "Which deals did you win or lose this week?",
      "Which lead should you call first on Monday?",
      "Which deal can you close or drop today?",
      "What did you learn from the deals you lost?",
      "What is the one outreach task for next week?",
    ],
    body: [
      {
        t: "answer",
        x: "A weekly pipeline review takes about fifteen minutes. Answer seven questions in order. Start with the stale deals, then the wins and losses, then the plan for next week. Pick one outreach task at the end, so the review ends with an action.",
      },
      {
        t: "p",
        x: "The review works only when you do it at the same time each week. Friday afternoon works well for many people, because the week is still fresh in your memory. Put it on the calendar as a repeating event.",
      },
      {
        t: "p",
        x: "The questions below run in order on purpose. Each answer makes the next one easier. Keep your pipeline open, and answer each question out loud or in one line of notes.",
      },
      { t: "h2", x: "1. Which deals have no next step?" },
      {
        t: "p",
        x: "Find each open deal without a next step and add one now, with a date. A deal without a next step will go quiet, even if the client is still interested.",
      },
      {
        t: "p",
        x: "Write the next step as an action, not a status. 'Send the revised quote by Thursday' is a next step. 'Waiting' is not.",
      },
      { t: "h2", x: "2. Which deals have sat in one stage the longest?" },
      {
        t: "p",
        x: "Look at the deals that have not moved for two or three weeks. For each one, decide whether to move it, follow up or drop it. Do not leave a deal in a stage just because you hope it will move later.",
      },
      {
        t: "p",
        x: "A simple worked example: a stage called 'Proposal sent' holds five deals. Two were sent last week and have dates. Three have been waiting for four weeks. You follow up on the three, and you drop one of them if the reply is no.",
      },
      { t: "h2", x: "3. Which deals did you win or lose this week?" },
      {
        t: "p",
        x: "Mark each one. Write one line about why it was won or lost. Those lines show patterns faster than memory does, especially after a few weeks.",
      },
      { t: "visual", kind: "next", caption: "The weekly review, with deals to clear and next steps to plan." },
      { t: "h2", x: "4. Which lead should you call first on Monday?" },
      {
        t: "p",
        x: "Pick one. Write the date and the call on the deal, so Monday starts with a clear task. One clear first call beats a long list you have to sort on Monday morning.",
      },
      { t: "h2", x: "5. Which deal can you close or drop today?" },
      {
        t: "p",
        x: "Some deals are finished. Close them, so the open list shows only real work. A closed deal with a short reason is more useful than an open deal you will never touch.",
      },
      { t: "h2", x: "6. What did you learn from the deals you lost?" },
      {
        t: "p",
        x: "Write down one reason from each lost deal. Two or three repeated reasons tell you what to change in your offer, your pricing or your follow-up. Look for the reason that appears more than once.",
      },
      { t: "h2", x: "7. What is the one outreach task for next week?" },
      {
        t: "p",
        x: "Choose one task, such as five new contacts or three follow-ups. One task is easier to finish than a long list, and it gives the next review something concrete to check.",
      },
      {
        t: "p",
        x: "Write the task at the top of your pipeline or your notes, so you see it first on Monday. Then close the review. The whole routine should take about fifteen minutes.",
      },
      {
        t: "p",
        x: "The first two weeks are the hardest. The list still holds old deals, and the review feels slow. Keep going. By the third week the list is shorter, and the questions take less time. Most of the gain comes from doing the review at all. Set a timer for fifteen minutes, and stop when it rings.",
      },
      {
        t: "p",
        x: "If you keep a notes file, paste the week's three numbers and the one outreach task there. After a year, those lines show your busiest months and your quietest ones, which helps you plan the next year.",
      },
      {
        t: "p",
        x: "The [weekly review checklist](/templates/weekly-review-checklist/) follows the same seven questions, so you can print it or keep it open while you work. The Wakeupsales app has a weekly review page that covers stale deals and the week's moves. You can [start on the free plan](/signup/) and run the review on your own deals.",
      },
    ],
    faq: [
      {
        q: "How long should a weekly review take?",
        a: "About fifteen minutes. If it takes longer, shorten the list of questions to the three that matter most, then add the rest back later.",
      },
      {
        q: "What if the week was quiet?",
        a: "Note it, and make outreach the one task for next week. A quiet week still gives you a clear plan.",
      },
      {
        q: "Should I review the pipeline with someone else?",
        a: "A solo owner can do it alone. If you work with one or two partners, review the same list together and agree on one task each.",
      },
    ],
  },

  // ---------- Articles ----------
  {
    slug: "how-much-does-a-crm-cost-for-solo-business",
    kind: "article",
    title: "CRM Cost for a Solo Business in 2026: What You Will Pay",
    metaTitle: "CRM Cost for a Solo Business in 2026",
    description:
      "See what CRM plans cost for a solo business in 2026, with listed prices, billing terms and the yearly cost of each plan. Checked on 2026-12-06.",
    excerpt: "A plain look at CRM prices for one person, with the yearly cost of each plan and the billing terms that change it.",
    category: "Pricing",
    date: BLOG_DATE,
    author: BLOG_AUTHOR,
    readMinutes: 8,
    tldr: [
      "The CRM cost for a solo business can start at zero, because several tools have a free plan.",
      "On the prices checked on 2026-12-06, several paid plans for one person start between about $7 and $12 per month. Some tools charge more, such as Folk at $24 per user.",
      "Compare the yearly cost, not the monthly price, because billing periods differ.",
      "Check each vendor's live pricing page before you buy, because prices change.",
    ],
    body: [
      {
        t: "answer",
        x: "The CRM cost for a solo business can start at zero, because several tools have a free plan. On the prices checked on 2026-12-06, several paid plans for one person start between about $7 and $12 per month. Compare the yearly cost, because some vendors bill yearly and others bill monthly.",
      },
      {
        t: "p",
        x: "Prices change often, and the terms differ from one vendor to the next. This article uses only what each vendor's pricing page listed on 2026-12-06. Where a page did not state a price, we say so instead of guessing.",
      },
      {
        t: "p",
        x: "The goal is a fair comparison for one person. We list the cost of each plan for one user, and we show the yearly total so you can compare like with like.",
      },
      { t: "h2", x: "What the words on a pricing page mean" },
      {
        t: "p",
        x: "Pricing pages use a few words that sound alike but mean different things. Check these before you compare any two numbers.",
      },
      {
        t: "ul",
        items: [
          "Per user or per seat: you pay for each person who logs in. For one person, both terms mean the same cost.",
          "Billed monthly: the price shown per month, paid every month.",
          "Billed yearly or annual: the monthly figure shown, paid once a year, usually at a discount.",
          "Free plan: a plan with no fee, with limits on users, contacts, records or deals.",
          "Trial: a time-limited test of a paid plan. A trial is not a free plan.",
        ],
      },
      { t: "h2", x: "What a free CRM costs a solo owner" },
      {
        t: "p",
        x: "A free plan costs nothing, but each one has a limit. HubSpot's free CRM covers up to 2 users and 1,000 contacts. Bigin's free plan covers one user and 500 records. Wakeupsales' free plan covers one pipeline and up to 100 open deals, with no trial clock.",
      },
      {
        t: "p",
        x: "A free plan is the right starting point when your limit is not close. Check the limit against your real numbers. If you have 40 open deals and expect 50 by the end of the quarter, a 100-deal limit gives you room. If you expect 300, it does not.",
      },
      { t: "h2", x: "What a paid plan costs for one person" },
      {
        t: "p",
        x: "The list below shows the listed price for one user on each paid plan. Figures are per user per month, from the vendor pages checked on 2026-12-06.",
      },
      {
        t: "ul",
        items: [
          "Bigin Express: $9 per month billed monthly, or $7 per month billed yearly.",
          "Flowlu Essential: $12 per month billed monthly, or $9 per month billed yearly.",
          "HubSpot Starter: from $7 per seat per month with annual payment, normally $20.",
          "Notion Plus: $10 per seat per month.",
          "Airtable Team: $20 per user per month billed annually. The monthly price is not stated on the page.",
          "Folk Standard: $24 per user per month shown with annual billing. The page lists no free plan.",
          "Wakeupsales Solo: $9 per month billed monthly. Wakeupsales Pro: $19 per month billed monthly.",
        ],
      },
      {
        t: "p",
        x: "Two things stand out. Several plans cost between $7 and $12 per month for one user. Folk's listed rate is the highest on this list, and it has no free plan.",
      },
      { t: "h2", x: "A worked example: a year of one plan" },
      {
        t: "p",
        x: "Take a solo coach who wants a pipeline and a next step on each client. She compares three plans at their listed rates for one user. Each number below is the monthly rate multiplied by twelve months.",
      },
      {
        t: "ul",
        items: [
          "Wakeupsales Solo at $9 per month, billed monthly: $9 × 12 = $108 for the year.",
          "Wakeupsales Pro at $19 per month, billed monthly: $19 × 12 = $228 for the year.",
          "Folk Standard at $24 per user per month, shown with annual billing: $24 × 12 = $288 for the year.",
        ],
      },
      {
        t: "p",
        x: "The gap is $180 a year between Solo and Folk Standard on these listed rates. Pro costs $120 a year more than Solo on the same monthly billing. Check that Folk's annual billing still applies on the day you buy, because the page shows the annual rate.",
      },
      { t: "visual", kind: "board", caption: "A single pipeline with sample deals, the kind of setup a solo plan covers." },
      { t: "h2", x: "How to choose the cheapest plan that fits" },
      {
        t: "p",
        x: "Start with the free plan that fits your work. Move to a paid plan only when you hit its limit. Count the yearly cost before you pay for a plan with features you will not use.",
      },
      {
        t: "p",
        x: "Use a three-step check. First, count your open deals and your users. Second, find the cheapest plan that covers both numbers. Third, compare the yearly cost, not the monthly price, against the value you expect from the tool.",
      },
      {
        t: "p",
        x: "For example, a solo consultant with 60 open deals fits the Wakeupsales free plan on deals, so the paid plan is not needed yet. If he adds an AI assistant later, the Pro plan is the first one that includes it. Check the [pricing page](/pricing/) for the current plan details.",
      },
      { t: "h2", x: "Questions to ask before you pay" },
      {
        t: "ul",
        items: [
          "Is the price per user, or for the whole account?",
          "Does the price change between monthly and yearly billing?",
          "What happens to my data if I cancel, and how do I export it?",
          "Which features do I use each week, and which are extra?",
        ],
      },
      {
        t: "p",
        x: "If you want to test a plan before you pay, start on the free plan with [Start on the free plan](/signup/). Then move to a paid plan when a real limit blocks you.",
      },
    ],
    faq: [
      {
        q: "What is the cheapest paid CRM for one person?",
        a: "On the prices checked on 2026-12-06, Bigin Express starts at $7 per month billed yearly. Check the live pricing page before you buy.",
      },
      {
        q: "Is a free CRM enough for a solo business?",
        a: "It can be, if your pipeline stays within the free limits. Wakeupsales' free plan covers one pipeline and up to 100 open deals.",
      },
      {
        q: "Why does Airtable show no monthly price?",
        a: "The Airtable pricing page lists Team and Business plans billed annually and does not state the monthly price. We have marked that as unverified.",
      },
    ],
  },
  {
    slug: "does-a-solo-business-need-an-ai-assistant-for-its-crm",
    kind: "article",
    title: "AI Assistant for Your CRM: Does a Solo Business Need One?",
    metaTitle: "Does a Solo Business Need an AI CRM Assistant?",
    description:
      "Learn when an AI assistant helps a solo business with its CRM, what MCP means in plain words, and when a simple daily list is enough. Honest guidance.",
    excerpt: "A simple test for when an AI assistant earns its place in a one-person CRM, and when a daily list does the job.",
    category: "AI",
    date: BLOG_DATE,
    author: BLOG_AUTHOR,
    readMinutes: 7,
    tldr: [
      "Most solo owners do not need an AI assistant in their first month.",
      "An assistant helps when you have many open deals and too little time to update them.",
      "MCP is a standard that lets an assistant read and change a tool's data.",
      "Wakeupsales offers assistant access through MCP on its Pro plan.",
    ],
    body: [
      {
        t: "answer",
        x: "A solo business needs an AI assistant for its CRM only when updating the CRM takes real time each week. If you have a few open deals and a daily list, you do not need one yet. If you have dozens of deals and spend hours on updates, an assistant can read and change your pipeline for you.",
      },
      {
        t: "p",
        x: "The question is not whether AI is useful. The question is whether the work in your CRM takes long enough to hand off. This article gives you a way to measure that, so you can decide with numbers instead of hype.",
      },
      {
        t: "p",
        x: "We cover when a daily list is enough, when an assistant helps, what MCP means, and what to check before you connect one.",
      },
      { t: "h2", x: "When a daily list is enough" },
      {
        t: "p",
        x: "A daily list of overdue next steps covers most solo pipelines. You open it, pick the first task, and move on. There is nothing to automate yet, and the list costs nothing extra.",
      },
      {
        t: "p",
        x: "If your pipeline has fewer than 30 open deals and you can update each one in a minute, the daily list is the right tool. Add an assistant later, when the updates take more time than the selling.",
      },
      { t: "h2", x: "When an assistant helps" },
      {
        t: "p",
        x: "An assistant helps when the updates are the slow part. Examples include logging a call from your notes, moving a deal after a reply, or listing the deals that have gone quiet this month.",
      },
      {
        t: "ul",
        items: [
          "You have more than 50 open deals and cannot keep up with updates.",
          "You log calls in a notes app and copy them into the CRM later.",
          "You want a summary of the week before your weekly review.",
        ],
      },
      { t: "h2", x: "What MCP means in plain words" },
      {
        t: "p",
        x: "MCP, or Model Context Protocol, is a standard that lets an AI assistant connect to a tool. Through MCP, the assistant can read your deals and update them, if you give it access. The tool decides what the assistant may read and change.",
      },
      {
        t: "p",
        x: "Wakeupsales offers access for an AI assistant through MCP on its Pro plan. The free plan does not include it. Read the [AI assistant feature page](/features/ai-assistant/) for the setup steps before you connect an assistant.",
      },
      { t: "visual", kind: "assistant", caption: "An assistant panel that reads the open deals and suggests the next update." },
      { t: "h2", x: "A worked example: a week with and without an assistant" },
      {
        t: "p",
        x: "Imagine 40 open deals, each needing one update a week. At two minutes per update, the updates take 80 minutes a week. That is one hour and twenty minutes of data entry before any selling starts.",
      },
      {
        t: "p",
        x: "Now imagine an assistant that updates the simple fields, such as the next-step date, and asks you to confirm the rest. If it cuts the update time in half, you save 40 minutes a week. You still review the changes, because the decisions stay yours.",
      },
      {
        t: "p",
        x: "Be careful with this math. Your times will differ, and an assistant needs checking. Measure one week of updates before you decide, and count the time you spend fixing the assistant's mistakes too.",
      },
      { t: "h2", x: "What to check before you connect an assistant" },
      {
        t: "p",
        x: "Connecting any tool to your pipeline gives it access to your deals. Check these points before you connect an assistant, and review them again each quarter.",
      },
      {
        t: "ul",
        items: [
          "Which deals and fields the assistant can read and change.",
          "How to remove the access you gave, if you stop using the assistant.",
          "Which assistant you connect, and what that assistant's own terms say.",
        ],
      },
      {
        t: "p",
        x: "Read each assistant's terms before you connect it, because those terms set how it handles your data. Wakeupsales describes its own data handling on its own documentation pages, so check those too.",
      },
      { t: "h2", x: "Who gains the most from an assistant" },
      {
        t: "p",
        x: "Coaches, consultants and service owners with long sales cycles often gain the most. They have many open deals, and each deal needs a short update after a call. A designer with five active projects gains less, and a daily list may be enough.",
      },
      {
        t: "p",
        x: "A simple rule is to start without an assistant for one month. Track how long your updates take each week. If the number grows past an hour, an assistant is worth a test.",
      },
      {
        t: "p",
        x: "You can start on the [free plan](/signup/) with one pipeline, and move to Pro when you want the assistant access. Compare the plans on the [pricing page](/pricing/) before you decide.",
      },
    ],
    faq: [
      {
        q: "Does Wakeupsales include an AI assistant?",
        a: "Access for an AI assistant through MCP is part of the Pro plan. The free plan does not include it.",
      },
      {
        q: "What is MCP?",
        a: "MCP, or Model Context Protocol, is a standard that lets an AI assistant read and change a tool's data.",
      },
      {
        q: "Can I use a daily list instead?",
        a: "Yes. A daily list of overdue next steps is enough for many solo pipelines, and it costs nothing extra.",
      },
    ],
  },
  {
    slug: "why-solo-operators-lose-quiet-deals",
    kind: "article",
    title: "Quiet Deals: Why Solo Operators Lose Them and How to Catch Them",
    metaTitle: "Why Solo Operators Lose Quiet Deals",
    description:
      "Quiet deals are the ones that die without a clear no. Learn the three common causes, and a simple weekly check that catches them before they are lost.",
    excerpt: "Most lost deals are not refusals. They go quiet, and a short weekly check catches them in time.",
    category: "Follow-up",
    date: BLOG_DATE,
    author: BLOG_AUTHOR,
    readMinutes: 7,
    tldr: [
      "Quiet deals usually fail for three reasons: no next step, no date, or no clear ask.",
      "A weekly check of deals with no activity catches most of them.",
      "Send one clear follow-up, then mark the deal lost if there is still no reply.",
    ],
    body: [
      {
        t: "answer",
        x: "Solo operators lose quiet deals because nothing reminds them to follow up. The deal does not die with a no. It fades. Check each open deal every week. Look for a missing next step or an old last contact, and send one clear follow-up before you mark it lost.",
      },
      {
        t: "p",
        x: "A quiet deal looks fine on your list. The lead has not said no, so the deal stays open. Weeks later it is still open, and nothing is happening. That is the most expensive kind of deal, because it blocks your attention without ever paying you.",
      },
      {
        t: "p",
        x: "This article explains the three causes of quiet deals, shows a fifteen-minute check, and gives a clear rule for when to let a deal go.",
      },
      { t: "h2", x: "Why deals go quiet" },
      {
        t: "p",
        x: "Three causes account for most quiet deals in a solo business. Each one has a simple check, and each one is easy to fix once you see it.",
      },
      {
        t: "ol",
        items: [
          "No next step: the deal has no task or date after the last call.",
          "No date: the next step exists, but it has no day attached, so it never shows as overdue.",
          "No clear ask: the last message did not ask for anything, so the lead had nothing to answer.",
        ],
      },
      {
        t: "p",
        x: "The first cause is the most common. A call ends with 'let me know', and nobody writes down what happens next. The second cause hides the first. A next step with no date looks fine on the list, but it never becomes due.",
      },
      { t: "h2", x: "How to find quiet deals in fifteen minutes" },
      {
        t: "p",
        x: "Once a week, sort your open deals by last contact. Look at the oldest ones first. The check takes about fifteen minutes for a list of 30 open deals.",
      },
      {
        t: "ol",
        items: [
          "Open each deal with no contact for two weeks or more.",
          "Check whether it has a next step with a date.",
          "If it has no next step, add one now, such as 'send the revised quote by Thursday'.",
          "If it has a next step, send the follow-up on that date, or move the date if the work has changed.",
        ],
      },
      { t: "visual", kind: "next", caption: "The daily list, with quiet deals and overdue next steps at the top." },
      { t: "h2", x: "A worked example with 30 open deals" },
      {
        t: "p",
        x: "Say you have 30 open deals. On Friday, four have had no contact in two weeks. Two of those four have a next step whose date has already passed. The other two have no next step at all. You add a next step to those two, and you send a follow-up on the two overdue ones. You mark nothing lost yet.",
      },
      {
        t: "p",
        x: "The next week, one of the two overdue deals replies. The other stays quiet, so you send one closing note. Of the two deals that had no next step, you send a follow-up on the date you set, and one of them replies. That leaves one deal open, with a next step on its calendar.",
      },
      {
        t: "p",
        x: "At the end of the second week, you have two replies, one closing note sent, and one deal still open. The check did its job. Nothing sat quiet for more than two weeks without a next step.",
      },
      { t: "h2", x: "When to mark a deal lost" },
      {
        t: "p",
        x: "Mark a deal lost after one clear follow-up and a short closing note, with no reply. A lost deal with a short reason tells you more than an open deal that never moves.",
      },
      {
        t: "p",
        x: "Write one reason in the lost field, such as 'no budget this quarter' or 'no reply after two follow-ups'. Those reasons show patterns after a few months, and they help you change your offer or your follow-up.",
      },
      { t: "h2", x: "Make the check a habit" },
      {
        t: "p",
        x: "Use the same check each week. Set a fixed time, such as Friday at 14:00, and keep it short. The habit matters more than the tool you use.",
      },
      {
        t: "p",
        x: "The Wakeupsales app shows overdue next steps in the daily list, and the weekly review page lists stale deals. A spreadsheet with a last-contact column and a next-step date works too, if you keep it up to date.",
      },
      {
        t: "p",
        x: "If you want the daily list and the stale-deal view in one place, [start on the free plan](/signup/). The plan includes one pipeline and up to 100 open deals. Then read the [weekly review guide](/guides/run-a-weekly-pipeline-review/) for the steps.",
      },
    ],
    faq: [
      {
        q: "How long should a deal be quiet before I follow up?",
        a: "Two weeks is a reasonable limit for most solo businesses. If your buying cycle is longer, set the limit to match your normal cycle.",
      },
      {
        q: "What if the lead never replies?",
        a: "Send one closing note, then mark the deal lost with a short reason. A clean list is more useful than an open list full of dead deals.",
      },
      {
        q: "Do I need a CRM to catch quiet deals?",
        a: "No. A spreadsheet with a last-contact column and a next-step date works. A CRM just makes the check faster.",
      },
    ],
  },
  {
    slug: "pipeline-review-ritual-for-one-person",
    kind: "article",
    title: "Pipeline Review Ritual for One Person: A Simple Weekly Routine",
    metaTitle: "A Simple Pipeline Review Ritual for One Person",
    description:
      "Build a 15-minute pipeline review you can repeat every week. Follow four steps, keep the same time each week, and track one outreach task.",
    excerpt: "A fixed fifteen-minute routine that clears stale deals, plans the week, and gives you one outreach task.",
    category: "Workflow",
    date: BLOG_DATE,
    author: BLOG_AUTHOR,
    readMinutes: 7,
    tldr: [
      "Set one fixed time each week for the review.",
      "Clear stale deals, check next steps, count the week, and pick one outreach task.",
      "Keep it under fifteen minutes so you repeat it.",
    ],
    body: [
      {
        t: "answer",
        x: "A pipeline review ritual is a short routine you repeat each week. It takes about fifteen minutes, and it follows the same four steps every time. It keeps your list honest and ends with one task you can finish before the next review.",
      },
      {
        t: "p",
        x: "A ritual works because it removes the decision of when and what. You do the same thing at the same time, and the list stays current. Most solo owners skip reviews when they are busy, which is exactly when the list needs them most.",
      },
      {
        t: "p",
        x: "The steps below take about fifteen minutes in total. Time each step once. If one step runs long, shorten it the next week rather than skipping the review.",
      },
      { t: "h2", x: "Step 1: clear stale deals (3 minutes)" },
      {
        t: "p",
        x: "Open the deals with no activity for two weeks. For each one, move it forward, follow up, or mark it lost. Do not leave a deal open just because you hope it will reply.",
      },
      {
        t: "p",
        x: "A stale deal is one with no contact for two weeks or more. The rule is simple, and it keeps the list honest. You can change the two-week limit if your sales cycle is longer.",
      },
      { t: "h2", x: "Step 2: check next steps (4 minutes)" },
      {
        t: "p",
        x: "Every open deal needs a next step and a date. Add the missing ones. Change a date if the work has moved, so the daily list stays accurate.",
      },
      {
        t: "p",
        x: "A next step is an action you can do this week. 'Follow up' is too vague. 'Email the scope and ask for a yes or no by Wednesday' is a real next step.",
      },
      { t: "h2", x: "Step 3: count the week (4 minutes)" },
      {
        t: "p",
        x: "Count the deals you won, lost and moved between stages this week. Write the three numbers in one line. Over a few weeks, the line shows a trend you can act on.",
      },
      {
        t: "p",
        x: "Keep the count simple. Three numbers are enough. If you start tracking more, you will spend the fifteen minutes on bookkeeping instead of decisions.",
      },
      { t: "visual", kind: "next", caption: "The weekly review, set up as a short list of questions." },
      { t: "h2", x: "Step 4: pick one outreach task (4 minutes)" },
      {
        t: "p",
        x: "Choose one task for next week, such as contacting five past clients or sending three proposals. Put it on your calendar with a time, so it has a place in the week.",
      },
      {
        t: "p",
        x: "One task is easier to finish than a long list. If the task is finished early, add a second one. If it slips, keep it as the first task for the next week.",
      },
      { t: "h2", x: "A worked example from start to finish" },
      {
        t: "p",
        x: "A web designer runs the review on Friday at 14:00. She has 22 open deals. Three have had no activity for two weeks. She closes one, follows up on one, and marks one lost. That is three deals handled in the first step.",
      },
      {
        t: "p",
        x: "Four deals lack a next step, so she adds one to each, with a date that falls this week or next. She counts the week next. There were two wins and one loss, and four deals moved to the proposal stage.",
      },
      {
        t: "p",
        x: "Her outreach task for next week is to send five proposals to past inquiries. She puts the task on Monday morning, and the review ends at about fifteen minutes. Next Friday she repeats the same steps.",
      },
      { t: "h2", x: "How to keep the ritual going" },
      {
        t: "p",
        x: "Put the review on your calendar as a repeating event. If you miss a week, do the review the next time you open the list. Do not skip two weeks in a row, because the list goes stale fast.",
      },
      {
        t: "p",
        x: "Keep the same place and the same order each time. A review you run in the same place takes less effort to start, and your brain knows what comes next.",
      },
      {
        t: "p",
        x: "Some weeks the numbers look bad. A quiet week, a lost deal or a slow month is normal. Write the numbers down anyway. The trend matters more than any single week, and the review is where you see it.",
      },
      {
        t: "p",
        x: "If you share a calendar with a partner, put the review on it so both of you can see the time block. A shared block protects the review from being moved.",
      },
      {
        t: "p",
        x: "On a short week, run only steps one and four. Those two steps keep the list honest and give you a task for next week.",
      },
      {
        t: "p",
        x: "The [weekly review checklist](/templates/weekly-review-checklist/) follows these four steps, so you can keep it open while you work. The Wakeupsales app has a weekly review page that follows the same steps. You can [start on the free plan](/signup/) and run the ritual on your own deals.",
      },
    ],
    faq: [
      {
        q: "What day is best for a pipeline review?",
        a: "Friday afternoon works for many solo owners, because the week is still fresh. Pick the day that you will keep.",
      },
      {
        q: "How long should it take?",
        a: "About fifteen minutes. If it runs longer, shorten step two to the deals that matter most this week.",
      },
      {
        q: "Should I review more than once a week?",
        a: "A weekly review is enough for most solo pipelines. Check the daily list each morning, which takes less time.",
      },
    ],
  },
  {
    slug: "what-a-consultant-crm-should-track",
    kind: "article",
    title: "CRM for Consultants: What to Track, and What to Skip",
    metaTitle: "CRM for Consultants: What to Track and Skip",
    description:
      "A practical look at CRM for consultants: which fields to track, which to skip, and how to keep a long sales cycle visible without extra work.",
    excerpt: "Track the few fields that move a consulting deal forward, and leave out the ones that only add upkeep.",
    category: "Pipeline",
    date: BLOG_DATE,
    author: BLOG_AUTHOR,
    readMinutes: 8,
    tldr: [
      "Track the contact, the deal value, the next step with a date, and one note per call.",
      "Skip fields you never read, such as lead source details you do not use.",
      "Use one stage per decision point, not one per meeting.",
    ],
    body: [
      {
        t: "answer",
        x: "A CRM for consultants should track four things. They are the contact, the deal value, the next step with a date, and a short note from each call. Anything else should earn its place by being read before a decision. Keep the set small, so the list stays current across a long sales cycle.",
      },
      {
        t: "p",
        x: "Consulting sales run long. A deal can stay open for months while the client reviews budgets and priorities. The CRM has to hold that thread without becoming a filing cabinet that nobody reads.",
      },
      {
        t: "p",
        x: "The sections below list the fields to track, the fields to skip, and how to set stages that match real decisions. A worked example shows how the four fields carry a six-month engagement.",
      },
      { t: "h2", x: "Track these four things" },
      {
        t: "p",
        x: "Each of the four fields answers a question you ask before a call or a proposal. If a field does not answer one of those questions, leave it out.",
      },
      {
        t: "ul",
        items: [
          "The contact: name, email, phone and company.",
          "The deal value: your estimate of the fee, in one number.",
          "The next step: one action with a date, such as 'send the scope by Monday'.",
          "The call note: two or three lines after each call, with what the client decided.",
        ],
      },
      {
        t: "p",
        x: "The deal value is an estimate, not a forecast. Write one number, and update it when the scope changes. If the number moves a lot, write a short note about why.",
      },
      { t: "h2", x: "What to skip" },
      {
        t: "p",
        x: "Skip any field you do not read before a call or a proposal. Common examples are detailed lead scoring, long custom lists of pain points, and source tags you never filter by.",
      },
      {
        t: "p",
        x: "A simple test works well. Open a deal before your next call. If you do not look at a field in the first minute, remove the field after a month of use.",
      },
      { t: "h2", x: "Use stages that match decisions" },
      {
        t: "p",
        x: "A stage should mark a decision, such as 'proposal sent' or 'client chose a date'. Do not create a stage for every meeting. Four to six stages cover most consulting pipelines.",
      },
      {
        t: "p",
        x: "A useful stage name describes what has happened, not what you plan to do. 'Scope agreed' tells you more than 'follow up on scope'.",
      },
      { t: "h2", x: "A worked example: a six-month engagement" },
      {
        t: "p",
        x: "A marketing consultant has one deal with a $4,000 estimated fee. The four stages are first call, scope sent, proposal sent, and signed. The next step on the deal reads 'send the revised scope by Tuesday'.",
      },
      {
        t: "p",
        x: "After each call she adds a two-line note. In month two, the client asks for a smaller scope. She updates the deal value to $3,000, writes a note about the change, and moves the next step date. The stage stays the same until the client decides.",
      },
      {
        t: "p",
        x: "Six months later, the deal has 14 call notes and one clear next step. She can see where it stands in seconds, without reading old emails. The $3,000 value matches the signed scope, so the forecast is accurate.",
      },
      { t: "visual", kind: "board", caption: "A consulting pipeline with four stages and sample deals." },
      { t: "h2", x: "Keep a long deal visible" },
      {
        t: "p",
        x: "Set a next-step date even when the client says 'maybe later'. Pick a date that matches their timeline, and write the reason in the note. A visible date keeps the deal on your daily list without extra work.",
      },
      {
        t: "p",
        x: "Move the date, not the stage, until a real decision changes. A deal that stays in the same stage for months is normal in consulting. A deal with no date is the one that goes quiet.",
      },
      { t: "h2", x: "Start small in Wakeupsales" },
      {
        t: "p",
        x: "Wakeupsales gives one pipeline on the free plan, with a next step on each deal and a daily list of overdue items. Start with the four fields above, and add a field only after you have read it before a decision.",
      },
      {
        t: "p",
        x: "Review the setup every quarter. Ask which field you never read, which stage no deal has used, and which note you wish you had written. Remove one thing, and keep one thing you wish you had tracked sooner.",
      },
      {
        t: "p",
        x: "A long cycle also needs a rule for when to stop. Decide in advance that a deal with no reply for three months moves to a closed stage with a reason. That rule keeps the pipeline honest without guilt.",
      },
      {
        t: "p",
        x: "You can compare the plans on the [pricing page](/pricing/) and then [start on the free plan](/signup/). Keep the setup small for the first month, then review it.",
      },
    ],
    faq: [
      {
        q: "How many fields should a consultant CRM have?",
        a: "Start with the four basics: contact, deal value, next step and call note. Add a field only after you have used it before a decision.",
      },
      {
        q: "How do I track a deal that takes months?",
        a: "Keep a next-step date on the deal, even when the client delays. Move the date, not the stage, until a real decision changes.",
      },
      {
        q: "Should I track every meeting as a stage?",
        a: "No. Stages should mark decisions. Put meeting details in the call note.",
      },
    ],
  },
];

export function findPost(slug: string): BlogPost | undefined {
  return POSTS.find((p) => p.slug === slug);
}
