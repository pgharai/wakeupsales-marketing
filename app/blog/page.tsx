import type { Metadata } from "next";
import { BlogIndex } from "@/components/blog-article";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical listicles and articles on CRM tools, pricing, follow-ups and weekly pipeline reviews for solo operators.",
};

export default function BlogHome() {
  return <BlogIndex />;
}
