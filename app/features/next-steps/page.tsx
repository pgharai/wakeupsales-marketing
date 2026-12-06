import type { Metadata } from "next";
import { FeaturePage, NextStepsMock } from "@/components/feature-page";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/features/next-steps/"),
  title: "Next steps and follow-ups",
  description: "Every deal shows its next step. Overdue tasks and quiet deals are flagged, and the daily list is ready when you open the app.",
};

export default function NextStepsPage() {
  return (
    <FeaturePage
      eyebrow="Next steps"
      title="A next step on every deal"
      intro="Overdue tasks and quiet deals are listed first. Open the app and the daily list is already there, so nothing waits in your head."
      visual={<NextStepsMock />}
      chipsTitle="What gets flagged"
      chips={["Next step on every deal", "Overdue tasks first", "Quiet deals flagged", "Daily list", "Tasks and activities", "Stage timeline"]}
      blocks={[
        {
          title: "Overdue tasks come first",
          body: "The list is sorted so the most urgent work is at the top, with the reason written out.",
        },
        {
          title: "Quiet deals get flagged",
          body: "A deal in its first stage for more than 7 days, or in a later stage for more than 14 days, is flagged. So is any deal with no activity for 14 days.",
        },
        {
          title: "A daily list, not a dashboard",
          body: "One short list of what to do today. You work through it and close the items as you go.",
        },
      ]}
      steps={[
        { title: "Add a next step with a date", body: "Every open deal needs one. The deal shows a warning until it has one." },
        { title: "Open the daily list", body: "Overdue work and flagged deals are at the top of the list." },
        { title: "Clear the flags", body: "Reply, move the deal, or log a call. The flag goes away when the deal moves on." },
      ]}
      plan="Tasks and activities are on the Free plan. Solo and Pro lift the 100-deal limit, so you can keep every deal in the same list."
    />
  );
}
