import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceArticle } from "@/components/resource-page";
import { USE_CASES } from "@/content/resources";
import { pageAlternates, seoTitle } from "@/lib/seo";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return USE_CASES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const r = USE_CASES.find((x) => x.slug === slug);
  if (!r) return {};
  return { title: seoTitle(r.title), description: r.description, ...pageAlternates(`/for/${slug}/`) };
}

export default async function UseCasePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const r = USE_CASES.find((x) => x.slug === slug);
  if (!r) notFound();
  return <ResourceArticle crumb="Use cases" crumbHref="/for/" resource={r} siblings={USE_CASES} />;
}
