import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog-article";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/blog/"),
  title: "Blog",
  description: "Practical articles and lists for solo operators and very small teams: pipelines, follow-ups, weekly reviews and the tools that help you sell more.",
};

export default function BlogHome() {
  return <BlogIndex />;
}
