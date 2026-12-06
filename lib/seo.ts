// Shared SEO, AEO and GEO helpers: canonical URLs, Open Graph URL, and JSON-LD structured data.
// JSON-LD must match the visible page text. Only FAQ answers that appear on the page go into FAQPage.
import { site } from "@/lib/site";

// Canonical link and Open Graph URL for a route. The path must end with "/".
export function pageAlternates(path: string) {
  const url = `${site.url}${path}`;
  // Only the canonical link here. An openGraph block would replace the layout one and drop the image.
  return { alternates: { canonical: url } };
}

export const ORGANIZATION_LD = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  url: site.url,
  logo: `${site.url}/brand/logo-wakeupsales.png`,
  description: site.description,
  sameAs: ["https://x.com/wakeupsales"],
};

export const WEBSITE_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: site.name,
  url: site.url,
  description: site.description,
  inLanguage: "en-US",
};

export function breadcrumbLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${site.url}${item.path}`,
    })),
  };
}

export function faqLd(faq: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

export function blogPostingLd(p: {
  title: string;
  description: string;
  slug: string;
  date: string;
  author: string;
}) {
  const url = `${site.url}/blog/${p.slug}/`;
  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: p.title,
    description: p.description,
    url,
    mainEntityOfPage: url,
    datePublished: p.date,
    dateModified: p.date,
    author: { "@type": "Organization", name: p.author, url: site.url },
    publisher: { "@type": "Organization", name: site.name, logo: { "@type": "ImageObject", url: `${site.url}/brand/logo-wakeupsales.png` } },
  };
}

// Renders JSON-LD as a script tag. Escapes "<" so the content cannot close the script early.
export function jsonLdProps(data: unknown) {
  return {
    type: "application/ld+json",
    dangerouslySetInnerHTML: { __html: JSON.stringify(data).replace(/</g, "\\u003c") },
  };
}

// Page title for a resource page. The layout adds " | Wakeupsales", so the whole title stays within
// 60 characters. Long titles keep the part before the first colon, cut at a word boundary if still too long.
export function seoTitle(title: string): string {
  const suffixLength = ` | ${site.name}`.length;
  if (title.length + suffixLength <= 60) return title;
  const head = title.split(":")[0].trim();
  if (head.length + suffixLength <= 60) return head;
  const limit = 60 - suffixLength;
  const cut = head.slice(0, limit + 1);
  return cut.slice(0, cut.lastIndexOf(" ")).trim();
}
