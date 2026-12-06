// Legal page copy. Plain English. Company details come from lib/legal.ts.
// Read by app/privacy, app/terms and app/cookies through components/legal-page.tsx.
// This is a starting draft, not legal advice. Have a lawyer review it before launch.

import { legal } from "@/lib/legal";
import { site } from "@/lib/site";

export type LegalSection = { heading: string; paragraphs: string[]; bullets?: string[] };
export type LegalDoc = { title: string; intro: string; sections: LegalSection[] };

const who = legal.legalName ?? "the company that runs Wakeupsales";
const contact = legal.privacyEmail ?? "the privacy contact listed on this page";

export const PRIVACY: LegalDoc = {
  title: "Privacy policy",
  intro: `This policy explains what personal data ${who} collects through ${site.name} and why. It covers the marketing site at ${site.url} and the app at ${site.appUrl}.`,
  sections: [
    {
      heading: "Who we are and how to reach us",
      paragraphs: [
        `${who} is the controller of personal data for ${site.name}.`,
        `For privacy questions or requests, write to ${contact}.`,
      ],
    },
    {
      heading: "What we collect",
      paragraphs: ["We collect only what we need to run the service."],
      bullets: [
        "Marketing site: the technical data your browser sends when it loads a page, such as IP address and browser type. We do not run analytics or advertising trackers on the marketing site.",
        "Account: your email address, which we use to send sign-in links.",
        "Your CRM data: the contacts, deals, notes, tasks and activities you enter into the app.",
        "Connected services: calendar, email and booking data from Google or Calendly, only if you connect those accounts.",
      ],
    },
    {
      heading: "How we use your data",
      paragraphs: ["We use your data to provide the service, keep it secure and meet legal obligations. Specifically:"],
      bullets: [
        "Send sign-in links to your email address.",
        "Show your pipeline, tasks and reports in the app.",
        "Send your text to an AI provider only when you press a button that asks for an AI draft or summary.",
        "Keep the service working, fix problems and protect accounts from misuse.",
      ],
    },
    {
      heading: "AI features and the providers we use",
      paragraphs: [
        "When you press Draft with AI or Summarize, the text you choose is sent to Anthropic, which provides the AI model. We send only the text needed for that request, such as a contact's first name, a deal stage and a few recent notes, or the transcript you chose to summarize.",
        "Anthropic processes that text to produce the draft or summary. Read Anthropic's privacy terms at https://www.anthropic.com before you use these features with sensitive information.",
      ],
    },
    {
      heading: "Email delivery",
      paragraphs: [
        "Sign-in emails are sent through the email provider we configure for the service. That provider receives your email address and the message content. We use one provider at a time, such as Resend, SendGrid or an SMTP host.",
      ],
    },
    {
      heading: "Google and Calendly connections",
      paragraphs: [
        "If you connect a Google account, Wakeupsales reads only the calendar events and email data the features you turn on need, such as meetings logged on a deal. Wakeupsales uses information from Google APIs only to provide those features. It does not use Google user data for advertising, and it does not allow humans to read your Google data except where you ask us to, for security, or where the law requires it.",
        "You can disconnect Google or Calendly at any time from the settings page. Disconnecting stops new data from coming in. Data already imported stays in your CRM until you delete it.",
      ],
    },
    {
      heading: "Where your data is stored",
      paragraphs: [
        legal.hostingProvider
          ? `Your CRM data is stored in a PostgreSQL database hosted by ${legal.hostingProvider}.`
          : "Your CRM data is stored in a PostgreSQL database. The hosting provider and region are listed here before launch.",
      ],
    },
    {
      heading: "How long we keep your data",
      paragraphs: [
        "We keep your CRM data for as long as your account is active. When you delete an account or a record, we remove it from the app. Backups may keep a copy for a limited time before they are overwritten.",
      ],
    },
    {
      heading: "Your choices and rights",
      paragraphs: [
        "You can see, correct and delete your data in the app. You can export your deals as a CSV file from the app at any time. To make another request, such as a copy of all data we hold about you or account deletion, write to the privacy contact above. We respond within the time the law requires.",
        "Depending on where you live, you may also have the right to object to processing or to complain to your local data protection authority.",
      ],
    },
    {
      heading: "Security",
      paragraphs: [
        "We use HTTPS to protect data sent between your browser and the service, and we limit who can access production data. No online service is perfectly secure, so keep your sign-in email account safe too.",
      ],
    },
    {
      heading: "Children",
      paragraphs: ["Wakeupsales is for business use by adults. Do not give us data about anyone under 16."],
    },
    {
      heading: "Changes to this policy",
      paragraphs: [
        `We update this policy when the service changes. The date at the top shows when it last changed. Material changes will be announced in the app.`,
      ],
    },
  ],
};

export const TERMS: LegalDoc = {
  title: "Terms of service",
  intro: `These terms govern your use of ${site.name} at ${site.url} and the app at ${site.appUrl}. By creating an account or using the service, you agree to them.`,
  sections: [
    {
      heading: "The service",
      paragraphs: [
        `${site.name} is a CRM for solo operators and very small teams. It keeps leads as deals, shows next steps, and includes AI features you can choose to use.`,
      ],
    },
    {
      heading: "Your account",
      paragraphs: [
        "You need an email address to sign in. You are responsible for activity on your account and for keeping your sign-in email secure. Tell us if you think someone else has access to your account.",
      ],
    },
    {
      heading: "Plans and payment",
      paragraphs: [
        `The free plan and any paid plans are listed on ${site.url}/pricing/. We may change prices with notice before they apply to your account. Paid plans renew until you cancel.`,
      ],
    },
    {
      heading: "Your data",
      paragraphs: [
        "You own the data you put into Wakeupsales. You give us permission to store and process it only to provide the service to you. You can export or delete it at any time, as described in the privacy policy.",
      ],
    },
    {
      heading: "Acceptable use",
      paragraphs: ["You agree not to:"],
      bullets: [
        "Use the service to send spam or unlawful messages.",
        "Try to break, scrape or overload the service.",
        "Upload data you do not have the right to use.",
        "Use AI features to produce content that is unlawful or that misleads people.",
      ],
    },
    {
      heading: "AI features",
      paragraphs: [
        "AI drafts and summaries are generated automatically and can be wrong. Check them before you send them to a client or act on them. You decide what to send.",
      ],
    },
    {
      heading: "Third-party services",
      paragraphs: [
        "Google, Calendly, Anthropic and email providers provide some features. Their terms apply to your use of those services. We are not responsible for their availability or conduct.",
      ],
    },
    {
      heading: "Availability",
      paragraphs: [
        "We work to keep the service available, but we do not promise it will always be uninterrupted or error-free. We may change or stop features, and we will give notice when a change affects paid features.",
      ],
    },
    {
      heading: "Ending your account",
      paragraphs: [
        "You can stop using Wakeupsales at any time. We can suspend or end an account that breaks these terms. After an account ends, we delete its data as described in the privacy policy.",
      ],
    },
    {
      heading: "Liability",
      paragraphs: [
        "To the extent the law allows, the service is provided as is, and our total liability for any claim is limited to the amount you paid us in the 12 months before the claim. Nothing in these terms limits liability that cannot be limited by law.",
      ],
    },
    {
      heading: "Governing law",
      paragraphs: [
        legal.governingLaw
          ? `These terms are governed by the law of ${legal.governingLaw}.`
          : "The governing law and courts for these terms are listed here before launch.",
      ],
    },
    {
      heading: "Contact",
      paragraphs: [
        `${who}${legal.registeredAddress ? `, ${legal.registeredAddress}` : ""}. Write to ${contact} with questions about these terms.`,
      ],
    },
  ],
};

export const COOKIES: LegalDoc = {
  title: "Cookie policy",
  intro: `This page explains which cookies and similar technologies ${site.name} uses.`,
  sections: [
    {
      heading: "The marketing site",
      paragraphs: [
        "The marketing site does not set advertising or analytics cookies. It stores one setting in your browser's local storage: your answer to the cookie banner. That setting is not sent to us.",
      ],
    },
    {
      heading: "The app",
      paragraphs: [
        "The app sets one essential cookie when you sign in. It keeps you signed in and is marked HTTP only, so scripts on the page cannot read it. You cannot use the app without it. It is removed when you sign out.",
      ],
    },
    {
      heading: "Changing your choice",
      paragraphs: [
        "You can change your answer by clearing this site's local storage in your browser. The banner then appears again on your next visit.",
      ],
    },
    {
      heading: "More information",
      paragraphs: [`Read the privacy policy at ${site.url}/privacy/ for how we handle personal data.`],
    },
  ],
};
