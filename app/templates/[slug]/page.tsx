import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceArticle } from "@/components/resource-page";
import { TEMPLATES } from "@/content/resources";
import { pageAlternates, seoTitle } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return TEMPLATES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const r = TEMPLATES.find((x) => x.slug === slug);
  if (!r) return {};
  return { title: seoTitle(r.title), description: r.description, ...pageAlternates(`/templates/${slug}/`) };
}

export default async function TemplatePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const r = TEMPLATES.find((x) => x.slug === slug);
  if (!r) notFound();
  return <ResourceArticle crumb="Templates" crumbHref="/templates/" resource={r} siblings={TEMPLATES} />;
}
