import type { Metadata } from "next";
import { ResourceIndex } from "@/components/resource-page";
import { GUIDES } from "@/content/resources";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/guides/"),
  title: "Guides",
  description: "Short how-to guides for setting up a sales pipeline, following up with leads, spotting stuck deals and running a weekly review, for solo operators.",
};

export default function GuideIndex() {
  return (
    <ResourceIndex
      title="Guides"
      intro="Short, practical steps for running a sales pipeline on your own. Each one takes less time to read than to do."
      basePath="/guides/"
      crumb="Guides"
      items={GUIDES}
    />
  );
}
