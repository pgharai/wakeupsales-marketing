import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResourceArticle } from "@/components/resource-page";
import { GUIDES } from "@/content/resources";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return GUIDES.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const r = GUIDES.find((x) => x.slug === slug);
  if (!r) return {};
  return { title: r.title, description: r.description };
}

export default async function GuidePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const r = GUIDES.find((x) => x.slug === slug);
  if (!r) notFound();
  return <ResourceArticle crumb="Guides" crumbHref="/guides/" resource={r} siblings={GUIDES} />;
}
