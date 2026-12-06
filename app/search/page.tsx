import type { Metadata } from "next";
import { SearchBox } from "@/components/search-box";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/search/"),
  title: "Search",
  description: "Search every page of the Wakeupsales site, including comparisons, guides, templates and blog articles, by keyword. Find the answer you need fast.",
  robots: { index: false, follow: true },
};

export default function SearchPage() {
  return (
    <div className="mx-auto max-w-3xl px-5 pb-24 pt-16">
      <h1 className="text-4xl font-bold tracking-tight">Search</h1>
      <div className="mt-8">
        <SearchBox />
      </div>
    </div>
  );
}
