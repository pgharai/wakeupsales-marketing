import type { Metadata } from "next";
import { ResourceIndex } from "@/components/resource-page";
import { TEMPLATES } from "@/content/resources";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/templates/"),
  title: "Free templates",
  description: "Free templates for follow-up emails, pipeline stages, proposals, weekly reviews and lead intake. Copy them, change the details, and use them today.",
};

export default function TemplateIndex() {
  return (
    <ResourceIndex
      title="Free templates"
      intro="Copy and change these for your own work. No sign-up needed to use them."
      basePath="/templates/"
      crumb="Free templates"
      items={TEMPLATES}
    />
  );
}
