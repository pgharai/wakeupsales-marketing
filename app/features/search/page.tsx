import type { Metadata } from "next";
import { FeaturePage, SearchMock } from "@/components/feature-page";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/features/search/"),
  title: "Search",
  description: "Find any contact or deal by name, company or note in Wakeupsales. Search runs across your pipeline, so you can jump to the right record fast.",
};

export default function SearchFeaturePage() {
  return (
    <FeaturePage
      eyebrow="Search"
      title="Find any lead, deal, or contact in two keystrokes"
      intro="Press Ctrl K on Windows or Cmd K on Mac. Search covers leads, deals, contacts, meetings, proposals, and pages, grouped so you can scan them."
      visual={<SearchMock />}
      chipsTitle="What search covers"
      chips={["Ctrl K or Cmd K", "Leads", "Deals", "Contacts", "Meetings", "Proposals", "Pages"]}
      blocks={[
        {
          title: "One box for everything",
          body: "Results are grouped by type, so a contact and the deal they belong to are easy to tell apart.",
        },
        {
          title: "Keyboard first",
          body: "Use the arrow keys to move through results and Enter to open one. You never need the mouse.",
        },
        {
          title: "Only your data",
          body: "Search covers only your own leads, deals, and contacts. Nothing from other accounts is shown.",
        },
      ]}
      steps={[
        { title: "Press Ctrl K or Cmd K", body: "The search box opens from any page in the app." },
        { title: "Type two letters or more", body: "Results appear as you type, matched on names, companies, and titles." },
        { title: "Open a result", body: "Use the arrow keys and Enter, or click the row you want." },
      ]}
      plan="Search is on every plan, including Free."
    />
  );
}
