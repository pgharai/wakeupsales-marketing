import type { Metadata } from "next";
import Link from "next/link";
import { PrimaryCta } from "@/components/cta";
import { COMPETITORS } from "@/content/competitors";
import { COMPARE } from "@/content/resources";
import { site } from "@/lib/site";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/compare/"),
  title: "Compare Wakeupsales to every alternative",
  description: "Compare Wakeupsales with HubSpot, Folk, Bigin, spreadsheets and other tools for a solo business or a small team, and choose the right fit.",
};

export default function CompareIndex() {
  return (
    <div className="pb-24 pt-20">
      <section className="mx-auto max-w-3xl px-5 text-center">
        <h1 className="font-display text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">
          Compare Wakeupsales to every alternative
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">
          Wakeupsales is a CRM for a solo business or a small team: one pipeline, a next step on every deal, and a weekly review. These pages show
          where it fits, where another tool fits better, and what each one costs.
        </p>
        <div className="mt-9 flex justify-center">
          <PrimaryCta href={site.signupPath}>Start on the free plan</PrimaryCta>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="font-display text-3xl font-extrabold tracking-tight">Alternatives to CRMs</h2>
        <p className="mt-2 text-ink/70">Compare Wakeupsales with the CRMs people most often consider.</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMPETITORS.map((c) => (
            <li key={c.slug}>
              <Link
                href={`/compare/${c.slug}-alternative/`}
                className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-colors hover:border-dawn"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-dawn">Comparison</span>
                <span className="mt-3 font-display text-2xl font-bold leading-snug">Wakeupsales vs {c.name}</span>
                <span className="mt-3 text-[15px] leading-relaxed text-ink/70">{c.summary}</span>
                <span className="mt-6 text-sm font-semibold text-ink">Read the comparison →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <section className="mx-auto mt-24 max-w-6xl px-5">
        <h2 className="font-display text-3xl font-extrabold tracking-tight">Other tools</h2>
        <p className="mt-2 text-ink/70">Spreadsheets and general-purpose tools that people use instead of a CRM.</p>
        <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {COMPARE.map((r) => (
            <li key={r.slug}>
              <Link
                href={`/compare/${r.slug}/`}
                className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-colors hover:border-dawn"
              >
                <span className="font-display text-xl font-bold leading-snug">{r.title}</span>
                <span className="mt-3 text-[15px] leading-relaxed text-ink/70">{r.description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
