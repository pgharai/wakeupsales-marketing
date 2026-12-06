import type { Metadata } from "next";
import { BoardMock, FeaturePage } from "@/components/feature-page";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/features/pipelines/"),
  title: "Custom pipelines and stages",
  description: "Set up one or more pipelines with your own stages. Wakeupsales keeps each deal in the right stage, so your board matches how you actually sell.",
};

export default function PipelinesPage() {
  return (
    <FeaturePage
      eyebrow="Pipeline"
      title="Stages that match how you actually sell"
      intro="Name each stage in your own words and give it a color. Free includes one pipeline. Solo adds as many as you need, for example one for new clients and one for renewals."
      visual={<BoardMock />}
      chipsTitle="Stage settings"
      chips={["Name", "Color", "Order", "Won or lost", "Separate pipelines"]}
      blocks={[
        {
          title: "Your names, your order",
          body: "Rename a stage, drag it to a new position, or add one. The board updates at once, and existing deals keep their stage.",
        },
        {
          title: "Colors you can scan",
          body: "Give each stage a color. A column of deals in one color tells you where the work is piling up before you read a word.",
        },
        {
          title: "More than one pipeline",
          body: "Keep new client work and renewals apart, each with its own stages. Solo and Pro have no limit on the number of pipelines.",
        },
      ]}
      steps={[
        { title: "Open pipeline settings", body: "The stage settings sit under the Pipelines section of Settings." },
        { title: "Name and color each stage", body: "Keep the names short and about what has happened, not what you hope will happen." },
        { title: "Add a second pipeline if you need it", body: "Create one for another kind of work. Each board shows only its own deals." },
      ]}
      plan="Free includes one pipeline with custom stages. Solo has unlimited pipelines."
    />
  );
}
