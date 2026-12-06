import type { Metadata } from "next";
import { PricingCards } from "@/components/pricing-toggle";
import { PLANS } from "@/content/pricing";
import { pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/pricing/"),
  title: "Pricing",
  description: "Compare the free plan, Solo and Pro plans for Wakeupsales. The free plan has one pipeline and up to 100 open deals, with no trial clock.",
};

const GROUPS: { title: string; rows: { label: string; values: string[] }[] }[] = [
  {
    title: "Pipeline",
    rows: [
      { label: "Pipelines", values: ["1", "Unlimited", "Unlimited"] },
      { label: "Open deals", values: ["Up to 100", "Unlimited", "Unlimited"] },
      { label: "Board and list views", values: ["Yes", "Yes", "Yes"] },
    ],
  },
  {
    title: "Data",
    rows: [{ label: "CSV export", values: ["No", "Yes", "Yes"] }],
  },
  {
    title: "AI assistant",
    rows: [
      { label: "MCP server for AI assistants", values: ["No", "No", "Yes"] },
      { label: "AI next-step suggestions", values: ["No", "No", "Yes"] },
    ],
  },
];

const PLAN_NAMES = PLANS.filter((p) => !p.comingLater).map((p) => p.name);

export default function PricingPage() {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-20">
      <div className="mx-auto max-w-3xl text-center">
        <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">Simple plans for solo businesses and small teams</h1>
        <p className="mt-6 text-lg leading-relaxed text-ink/75">
          Start on the free plan. Move to Solo when you want unlimited deals, or Pro when you want an AI assistant working
          from your pipeline.
        </p>
      </div>

      <PricingCards />

      <section className="mt-28">
        <h2 className="font-display text-4xl font-bold tracking-tight">Compare the plans</h2>
        <div className="mt-8 overflow-x-auto rounded-3xl border border-line bg-card">
          <table className="w-full min-w-[640px] text-sm">
            <thead className="border-b border-line text-left">
              <tr>
                <th className="px-6 py-4 font-medium text-ink/60" scope="col">Feature</th>
                {PLAN_NAMES.map((name) => (
                  <th key={name} scope="col" className="px-6 py-4 font-semibold">{name}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {GROUPS.map((g) => (
                <GroupRows key={g.title} title={g.title} rows={g.rows} />
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="mt-28 grid gap-12 md:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-bold tracking-tight">Questions about billing</h2>
          <dl className="mt-8 divide-y divide-line border-y border-line">
            <div className="py-5">
              <dt className="font-semibold">Can I switch plans later?</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-ink/75">
                Yes. Upgrade or downgrade at any time. Your deals stay as they are. Billing changes take effect on the next
                invoice.
              </dd>
            </div>
            <div className="py-5">
              <dt className="font-semibold">What happens if I pass 100 deals on Free?</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-ink/75">
                You can still open and edit the deals you have. New deals stop at the limit until you move to Solo or archive
                lost deals.
              </dd>
            </div>
            <div className="py-5">
              <dt className="font-semibold">Do I lose my data if I cancel?</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-ink/75">
                No. Export everything to CSV from Settings before you leave, on Solo or Pro. You can also keep using the Free
                plan.
              </dd>
            </div>
          </dl>
        </div>
        <div className="rounded-3xl border border-line bg-card p-8 self-start">
          <h2 className="font-display text-3xl font-bold tracking-tight">Pro+ is not on sale yet</h2>
          <p className="mt-5 leading-relaxed text-ink/75">
            Pro+ adds Gmail import, Chrome lead capture, and calendar sync. Those features are still in development, so the
            price is not final. Pro is the highest plan you can buy today.
          </p>
        </div>
      </section>

      <p className="mt-20 text-center text-xs text-ink/55">
        Prices in US dollars, before tax. Plan details are reviewed before each release.
      </p>
    </div>
  );
}

function GroupRows({ title, rows }: { title: string; rows: { label: string; values: string[] }[] }) {
  return (
    <>
      <tr className="border-b border-line bg-paper/60">
        <th colSpan={PLAN_NAMES.length + 1} scope="colgroup" className="px-6 py-3 text-left text-xs font-semibold uppercase tracking-wider text-dawn">
          {title}
        </th>
      </tr>
      {rows.map((r) => (
        <tr key={r.label} className="border-b border-line last:border-0">
          <th scope="row" className="px-6 py-3.5 text-left font-normal text-ink/80">{r.label}</th>
          {r.values.map((v, i) => (
            <td key={i} className="px-6 py-3.5 text-ink/85">{v}</td>
          ))}
        </tr>
      ))}
    </>
  );
}
