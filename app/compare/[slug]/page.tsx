import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CompareAlternative } from "@/components/compare-alternative";
import { ResourceArticle } from "@/components/resource-page";
import { COMPETITORS, type Competitor } from "@/content/competitors";
import { COMPARE } from "@/content/resources";
import { pageAlternates, seoTitle } from "@/lib/seo";

type Params = { slug: string };

const ALT_SUFFIX = "-alternative";

function findAlternative(slug: string): Competitor | undefined {
  if (!slug.endsWith(ALT_SUFFIX)) return undefined;
  const base = slug.slice(0, -ALT_SUFFIX.length);
  return COMPETITORS.find((c) => c.slug === base);
}

export function generateStaticParams(): Params[] {
  return [
    ...COMPETITORS.map((c) => ({ slug: `${c.slug}${ALT_SUFFIX}` })),
    ...COMPARE.map((r) => ({ slug: r.slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const alt = findAlternative(slug);
  if (alt) {
    return {
      title: seoTitle(`${alt.name} alternative: Wakeupsales compared`),
      description: `How Wakeupsales compares with ${alt.name} for a solo business or a small team: features, pricing, and when ${alt.name} is the better choice.`,
      ...pageAlternates(`/compare/${slug}/`),
    };
  }
  const r = COMPARE.find((x) => x.slug === slug);
  if (!r) return {};
  return { title: seoTitle(r.title), description: r.description, ...pageAlternates(`/compare/${slug}/`) };
}

export default async function ComparePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const alt = findAlternative(slug);
  if (alt) return <CompareAlternative c={alt} />;

  const r = COMPARE.find((x) => x.slug === slug);
  if (!r) notFound();
  return <ResourceArticle crumb="Tools compared" crumbHref="/compare/" resource={r} siblings={COMPARE} />;
}
