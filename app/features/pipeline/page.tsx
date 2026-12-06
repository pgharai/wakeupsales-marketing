import type { Metadata } from "next";
import { BoardMock, FeaturePage } from "@/components/feature-page";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/features/pipeline/"),
  title: "Pipeline board",
  description: "See every deal on one pipeline board, with stages, values and next steps. Wakeupsales shows the deals that need attention before they go quiet.",
};

export default function PipelinePage() {
  return (
    <FeaturePage
      eyebrow="Pipeline"
      title="A board you can read at a glance"
      intro="Stages run left to right, with the value and deal count in each column. Drag a deal to its next stage, or add one straight from the column."
      visual={<BoardMock />}
      chipsTitle="Included in the pipeline"
      chips={["Board view", "List view", "Drag to move", "Quick add in a column", "Stage colors", "Win chance per stage", "Multiple pipelines"]}
      blocks={[
        {
          title: "Move deals with a drag",
          body: "Drop a deal into the next stage and the change is saved. Each move is recorded on the deal's timeline.",
        },
        {
          title: "Add a deal from the column",
          body: "A title is enough to start. Add the contact, value, and details later.",
        },
        {
          title: "Set up stages your way",
          body: "Rename stages, pick a color for each, and set the chance of winning. Keep a separate pipeline for each kind of work.",
        },
      ]}
      steps={[
        { title: "Open the pipeline", body: "Your default pipeline opens first. Switch pipelines from the picker at the top." },
        { title: "Drag a deal forward", body: "Move it to the stage it has reached. The column totals update as you go." },
        { title: "Check the timeline", body: "Every stage change is listed on the deal, so you can see how it got there." },
      ]}
      plan="The board and list views are on every plan, including Free. Free has one pipeline and up to 100 open deals. Solo and Pro have unlimited pipelines and deals."
    />
  );
}
