import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle } from "@/components/blog-article";
import { POSTS, findPost } from "@/content/blog";
import { blogPostingLd, breadcrumbLd, faqLd, jsonLdProps, pageAlternates } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return POSTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = findPost(slug);
  if (!p) return {};
  return { title: p.metaTitle, description: p.description, ...pageAlternates(`/blog/${slug}/`) };
}

export default async function BlogPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = findPost(slug);
  if (!p) notFound();
  return (
    <>
      <script {...jsonLdProps(blogPostingLd(p))} />
      {p.faq.length > 0 && <script {...jsonLdProps(faqLd(p.faq))} />}
      <script
        {...jsonLdProps(
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: "Blog", path: "/blog/" },
            { name: p.title, path: `/blog/${p.slug}/` },
          ]),
        )}
      />
      <BlogArticle post={p} />
    </>
  );
}
