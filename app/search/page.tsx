import type { Metadata } from "next";
import { SearchBox } from "@/components/search-box";

export const metadata: Metadata = {
  title: "Search",
  description: "Search the Wakeupsales site.",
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
