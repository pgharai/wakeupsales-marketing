import type { Metadata } from "next";
import { FeaturePage } from "@/components/feature-page";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/features/contacts/"),
  title: "Contacts and activity log",
  description: "Keep every contact with their deals, notes and next steps in one place. Wakeupsales is a CRM built for solo operators and very small teams.",
};

function ContactMock() {
  return (
    <div className="rounded-3xl border border-line bg-card p-6 shadow-[0_24px_60px_rgba(0,0,0,.08)]">
      <p className="text-base font-semibold">Ana Ruiz</p>
      <p className="text-xs text-ink/60">Studio Ruiz · ana@example.com</p>
      <div className="mt-5 flex flex-col gap-3">
        <div className="rounded-2xl bg-paper p-4">
          <p className="text-xs font-semibold text-ink/60">Deal</p>
          <p className="mt-1 text-sm font-semibold">Brand refresh · Proposal</p>
        </div>
        <div className="rounded-2xl bg-paper p-4">
          <p className="text-xs font-semibold text-ink/60">Activity · 2 days ago</p>
          <p className="mt-1 text-sm text-ink/85">Call. She wants the logo options before the deck.</p>
        </div>
        <div className="rounded-2xl bg-paper p-4">
          <p className="text-xs font-semibold text-ink/60">Next step · Thursday</p>
          <p className="mt-1 text-sm text-ink/85">Send three logo options</p>
        </div>
      </div>
      <p className="pt-4 text-xs text-ink/55">Sample data.</p>
    </div>
  );
}

export default function ContactsPage() {
  return (
    <FeaturePage
      eyebrow="Contacts"
      title="Every person, with their deals and history"
      intro="A contact can have several deals over time. Each call, email and meeting is logged against the contact, so the next conversation starts with what was said last."
      visual={<ContactMock />}
      blocks={[
        {
          title: "One record per person",
          body: "Keep the name, company, email and phone for each person in one record. Search finds the contact, and each deal they are part of links back to it.",
        },
        {
          title: "A log you can read",
          body: "Add an activity after each call or message. Write one line about what they said, so you do not rely on memory.",
        },
        {
          title: "Meetings with the deal",
          body: "Record a meeting on the deal it belongs to. It shows up in the deal's history and in search.",
        },
      ]}
      steps={[
        { title: "Find or add the contact", body: "Search first. If they are new, add the name, email and company once." },
        { title: "Log the conversation", body: "After the call, add an activity with one or two lines about what matters." },
        { title: "Set the next step", body: "Add a next step with a date to the deal, so the contact appears in your daily list." },
      ]}
      plan="Contacts, activities and tasks are on the Free plan. Upgrade when you want more than one pipeline or the CSV export."
    />
  );
}
