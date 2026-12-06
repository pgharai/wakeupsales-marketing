import type { Metadata } from "next";
import Link from "next/link";
import { PrimaryCta } from "@/components/cta";
import { site } from "@/lib/site";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/features/"),
  title: "Features",
  description: "The Wakeupsales features for solo operators: a pipeline board, next steps for every deal, AI assistant access, search, quick add and weekly review.",
};

const PAGES = [
  { href: "/features/pipeline/", title: "Pipeline board", body: "Drag deals between stages, add one from the column, and set stage colors and win chances." },
  { href: "/features/next-steps/", title: "Next steps", body: "Every deal shows what to do next. Overdue work and quiet deals are flagged in one daily list." },
  { href: "/features/ai-assistant/", title: "AI assistant (Pro)", body: "An MCP server lets your assistant read your pipeline, move deals, and log work." },
  { href: "/features/search/", title: "Search", body: "One box for leads, deals, contacts, meetings, proposals, and pages. Ctrl K or Cmd K." },
  { href: "/features/quick-add/", title: "Quick add", body: "Add a deal from a stage column with a title. It stays on the board." },
  { href: "/features/pipelines/", title: "Custom pipelines", body: "Name your stages, pick their colors, and keep separate pipelines for different work." },
  { href: "/features/weekly-review/", title: "Weekly review", body: "Won and lost deals, stage moves, and the stale deals to clear each week." },
  { href: "/features/csv-export/", title: "CSV export", body: "Download every deal as a file for Excel, Google Sheets or Numbers." },
  { href: "/features/contacts/", title: "Contacts and activity", body: "One record per person, with the calls and meetings logged against them." },
];

export default function FeaturesIndex() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-20">
      <div className="max-w-2xl">
        <h1 className="font-display text-5xl font-bold tracking-tight">Features</h1>
        <p className="mt-5 text-lg leading-relaxed text-ink/75">
          One page for each part of the app. Every page shows what the feature does, what it changes, and which plan it is on.
        </p>
      </div>
      <ul className="mt-14 grid gap-5 sm:grid-cols-2">
        {PAGES.map((p) => (
          <li key={p.href}>
            <Link href={p.href} className="flex h-full flex-col rounded-3xl border border-line bg-card p-8 transition-colors hover:border-dawn">
              <span className="font-display text-2xl font-bold tracking-tight">{p.title}</span>
              <span className="mt-3 text-[15px] leading-relaxed text-ink/75">{p.body}</span>
            </Link>
          </li>
        ))}
      </ul>
      <div className="mt-16">
        <PrimaryCta href={site.signupPath}>Start on the free plan</PrimaryCta>
      </div>
    </div>
  );
}
