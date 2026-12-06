import type { Metadata } from "next";
import { BoardMock, FeaturePage } from "@/components/feature-page";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/features/quick-add/"),
  title: "Quick add from a stage",
  description: "Add a lead in seconds from the board. Wakeupsales keeps the setup short, so a new inquiry becomes a deal with a stage and a next step right away.",
};

export default function QuickAddPage() {
  return (
    <FeaturePage
      eyebrow="Pipeline"
      title="Add a deal from the column it belongs in"
      intro="When a lead comes in while you are looking at the board, type the title and press enter. The deal lands in that stage, and you stay where you were."
      visual={<BoardMock />}
      blocks={[
        {
          title: "Title and stage only",
          body: "Quick add asks for the two things you need to start. The value, contact and next step can come after, when you have them.",
        },
        {
          title: "Stays on the board",
          body: "The deal is created without opening its page. You keep the place you were in and move on to the next lead.",
        },
        {
          title: "Full detail when you want it",
          body: "Open the deal from its card to add the value, contact, notes and tasks. Nothing is locked until you do.",
        },
      ]}
      steps={[
        { title: "Open the column", body: "Use the add control in the stage where the lead belongs. A title field opens in that column." },
        { title: "Type the title", body: "Use the client or project name, so you can find it later in search." },
        { title: "Press Add or Enter", body: "The deal appears in that column. Open it when you have time to fill in the rest." },
      ]}
      plan="Quick add is on the Free plan, on the pipeline board. The board is where most people spend their day."
    />
  );
}
