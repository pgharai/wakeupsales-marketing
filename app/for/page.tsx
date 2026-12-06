import type { Metadata } from "next";
import { ResourceIndex } from "@/components/resource-page";
import { USE_CASES } from "@/content/resources";

export const metadata: Metadata = {
  title: "Use cases",
  description: "How solo designers, consultants, photographers, bookkeepers and coaches set up a pipeline in Wakeupsales.",
};

export default function UseCaseIndex() {
  return (
    <ResourceIndex
      title="Use cases"
      intro="Stages, next steps and weekly reviews for the kinds of solo work people run in Wakeupsales."
      basePath="/for/"
      crumb="Use cases"
      items={USE_CASES}
    />
  );
}
