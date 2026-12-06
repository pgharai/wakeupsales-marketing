import type { Metadata } from "next";
import { FeaturePage, NextStepsMock } from "@/components/feature-page";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/features/weekly-review/"),
  title: "Weekly review",
  description: "Run a short weekly pipeline review in Wakeupsales. See open deals, stuck deals and next steps in one view, then decide what to do this week.",
};

export default function WeeklyReviewPage() {
  return (
    <FeaturePage
      eyebrow="Review"
      title="A fifteen-minute review of the whole pipeline"
      intro="The review page covers the current week. It shows deals won and lost, new deals, stage moves, and the open deals with no recent activity. You can work through all of it from one screen."
      visual={<NextStepsMock />}
      blocks={[
        {
          title: "Stale deals",
          body: "Open deals with no activity for a set number of days are listed together, so you can move them, follow up or close them.",
        },
        {
          title: "Won, lost and new",
          body: "Deals won, deals marked lost and deals created this week, with the value of the wins, so the week's result is in one place.",
        },
        {
          title: "Stage moves and work done",
          body: "Each stage change this week, with the date, plus the activities logged and the next steps completed.",
        },
      ]}
      steps={[
        { title: "Open the review", body: "Pick Weekly review from the app menu. It opens on the current week." },
        { title: "Clear the stale deals", body: "For each one, move it, set a next step, or mark it lost. Nothing has to stay unsorted." },
        { title: "Pick one thing", body: "Write the one action that will move the pipeline most next week, then close the page." },
      ]}
      plan="The weekly review is on the Free plan, with the same page on every plan."
    />
  );
}
