import Link from "next/link";
import { PrimaryCta, SecondaryCta } from "@/components/cta";
import { AssistantMock, BoardMock, NextStepsMock, SearchMock } from "@/components/feature-page";
import type { Competitor, CompareCell } from "@/content/competitors";
import { site } from "@/lib/site";

// FAQ answers use only facts from the app and the vendor pages in content/competitors.ts.
function faqs(c: Competitor) {
  return [
    {
      q: `Is Wakeupsales better than ${c.name}?`,
      a: `It depends on the job. Wakeupsales is built around one pipeline, a next step on every deal and a weekly review. ${c.name} is the better choice when ${c.betterChoiceWhen[0].charAt(0).toLowerCase() + c.betterChoiceWhen[0].slice(1)}`,
    },
    {
      q: `How much does ${c.name} cost compared with Wakeupsales?`,
      a: `Wakeupsales Solo is $9 a month and Pro is $19 a month, billed monthly, with annual options. ${c.pricing.facts[0]} We checked ${c.name}'s pricing on ${c.pricing.checkedOn}. Check the vendor page before you decide, because plans change.`,
    },
    {
      q: "Can I take my data out of Wakeupsales?",
      a: "Yes. Solo and Pro export every deal to a CSV file from Settings, so you keep a copy of your pipeline if you leave.",
    },
    {
      q: "Does Wakeupsales work with an AI assistant?",
      a: "On Pro, yes. Wakeupsales runs an MCP server, so an AI assistant that supports MCP can read your deals and update them. You create a token in Settings and can revoke it at any time.",
    },
  ];
}

const MARK: Record<CompareCell["status"], { dot: string; label: string }> = {
  yes: { dot: "bg-sage", label: "text-ink" },
  no: { dot: "bg-ink/25", label: "text-ink/55" },
  partial: { dot: "bg-dawn/60", label: "text-ink/80" },
  verify: { dot: "bg-amber-500", label: "text-amber-800" },
};

function Cell({ cell }: { cell: CompareCell }) {
  const m = MARK[cell.status];
  return (
    <span className={`flex items-start gap-2.5 ${m.label}`}>
      <span aria-hidden className={`mt-[7px] h-2 w-2 shrink-0 rounded-full ${m.dot}`} />
      {cell.value}
    </span>
  );
}

export function CompareAlternative({ c }: { c: Competitor }) {
  const usWins = c.table.filter((r) => r.us.status === "yes" && r.them.status !== "yes").length;
  const rated = c.table.filter((r) => r.them.status !== "verify").length;
  const reasonMocks = [<NextStepsMock key="n" />, <SearchMock key="s" />, <AssistantMock key="a" />];

  return (
    <article className="pb-24 pt-16">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-5 text-center">
        <nav aria-label="Breadcrumb" className="mx-auto w-fit rounded-full border border-line bg-white px-4 py-1.5 text-sm text-ink/65">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span className="mx-2 text-ink/35">›</span>
          <Link href="/compare/" className="hover:text-ink">Compare</Link>
          <span className="mx-2 text-ink/35">›</span>
          <span className="text-ink">{c.name}</span>
        </nav>
        <h1 className="mt-8 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">
          How is Wakeupsales different from {c.name} for a solo business or a small team?
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">{c.summary}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <PrimaryCta href={site.signupPath}>Start on the free plan</PrimaryCta>
          <SecondaryCta href="/pricing/">See plans</SecondaryCta>
        </div>
      </section>

      {/* Product image */}
      <section className="mx-auto mt-16 max-w-4xl px-5">
        <BoardMock />
        <p className="mt-3 text-center text-xs text-ink/55">Illustration. The stages and deals are sample data.</p>
      </section>

      {/* Comparison table */}
      <section className="mx-auto mt-24 max-w-5xl px-5">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Feature comparison</h2>
        <p className="mt-3 text-ink/70">
          Wakeupsales is marked yes on {usWins} of {rated} rows that we could check against {c.name}. Rows marked
          “To verify” are not counted.
        </p>
        <div className="mt-8 overflow-x-auto rounded-2xl border border-line bg-white">
          <table className="w-full min-w-[620px] text-sm">
            <thead className="border-b border-line text-left">
              <tr>
                <th scope="col" className="w-1/4 px-6 py-4 font-medium text-ink/60">Feature</th>
                <th scope="col" className="px-6 py-4 font-semibold">Wakeupsales</th>
                <th scope="col" className="px-6 py-4 font-semibold">{c.name}</th>
              </tr>
            </thead>
            <tbody>
              {c.table.map((r) => (
                <tr key={r.row} className="border-b border-line last:border-0">
                  <th scope="row" className="px-6 py-4 text-left font-normal text-ink/80">{r.row}</th>
                  <td className="px-6 py-4"><Cell cell={r.us} /></td>
                  <td className="px-6 py-4"><Cell cell={r.them} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Reasons, each with an image */}
      <section className="mx-auto mt-28 max-w-6xl px-5">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Why people switch from {c.name}</h2>
        <p className="mt-3 max-w-2xl text-ink/70">The three reasons we hear most from solo operators.</p>
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {c.wakeUpCellsWinsWhen.map((reason, i) => (
            <div key={reason} className="flex flex-col rounded-3xl border border-line bg-white p-6">
              <div className="rounded-2xl bg-card p-4">{reasonMocks[i % reasonMocks.length]}</div>
              <p className="mt-2 text-xs font-semibold text-dawn">Reason {i + 1}</p>
              <p className="mt-2 text-lg font-semibold leading-snug">{reason}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="mx-auto mt-28 max-w-4xl px-5">
        <div className="rounded-3xl border border-line bg-white p-8">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">{c.name} pricing</h2>
          <ul className="mt-5 flex list-disc flex-col gap-2 pl-5 text-[15px] leading-relaxed text-ink/80">
            {c.pricing.facts.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <p className="mt-5 text-xs text-ink/60">
            Checked {c.pricing.checkedOn} on{" "}
            <a href={c.pricing.source} className="underline" rel="nofollow noopener">
              {c.name}&apos;s pricing page
            </a>
            . Plans change, so check the vendor page before you decide.
          </p>
        </div>
      </section>

      {/* Choose */}
      <section className="mx-auto mt-28 grid max-w-5xl gap-6 px-5 md:grid-cols-2">
        <div className="rounded-3xl border border-line bg-white p-8">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Choose {c.name} if</h2>
          <ul className="mt-5 flex flex-col gap-3 text-[15px] leading-relaxed text-ink/80">
            {c.betterChoiceWhen.map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-ink/40" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className="rounded-3xl border border-dawn bg-white p-8">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Choose Wakeupsales if</h2>
          <ul className="mt-5 flex flex-col gap-3 text-[15px] leading-relaxed text-ink/80">
            {c.wakeUpCellsWinsWhen.map((t) => (
              <li key={t} className="flex gap-3">
                <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Who should pick which */}
      <section className="mx-auto mt-28 max-w-6xl px-5">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Who each one suits</h2>
        <p className="mt-3 max-w-2xl text-ink/70">Start from the job you do most, then read the page for that job.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {[
            { href: "/for/consultants/", title: "Independent consultant", body: "Long sales cycles with several meetings before a signed contract." },
            { href: "/for/freelance-designers/", title: "Freelance designer", body: "Inquiries that stall after the first reply, and proposals to chase." },
            { href: "/for/coaches/", title: "Solo coach", body: "Discovery calls and enrolments, with a next step after each call." },
            { href: "/for/photographers/", title: "Photographer", body: "Bookings tied to a date, with quotes that need a follow-up." },
          ].map((u) => (
            <Link key={u.href} href={u.href} className="flex h-full flex-col rounded-2xl border border-line bg-white p-6 transition-colors hover:border-dawn">
              <span className="font-semibold">{u.title}</span>
              <span className="mt-2 text-sm leading-relaxed text-ink/70">{u.body}</span>
              <span className="mt-auto pt-5 text-sm font-semibold text-ink">See the setup →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto mt-28 max-w-3xl px-5">
        <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Common questions about Wakeupsales and {c.name}</h2>
        <dl className="mt-10 divide-y divide-line border-y border-line">
          {faqs(c).map((f) => (
            <div key={f.q} className="py-6">
              <dt className="font-semibold text-ink">{f.q}</dt>
              <dd className="mt-3 leading-relaxed text-ink/75">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Related */}
      <section className="mx-auto mt-24 max-w-5xl px-5">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">Keep reading</h2>
        <ul className="mt-6 grid gap-4 md:grid-cols-3">
          <li><Link href="/compare/" className="block rounded-2xl border border-line bg-white p-5 hover:border-dawn"><span className="font-semibold">All comparisons</span><span className="mt-1 block text-sm text-ink/65">Every CRM and tool we compare with.</span></Link></li>
          <li><Link href="/guides/set-up-a-pipeline-for-one-person/" className="block rounded-2xl border border-line bg-white p-5 hover:border-dawn"><span className="font-semibold">Set up a pipeline</span><span className="mt-1 block text-sm text-ink/65">Pick stages that match how you sell.</span></Link></li>
          <li><Link href="/templates/weekly-review-checklist/" className="block rounded-2xl border border-line bg-white p-5 hover:border-dawn"><span className="font-semibold">Weekly review checklist</span><span className="mt-1 block text-sm text-ink/65">A fifteen-minute review, step by step.</span></Link></li>
        </ul>
      </section>

      {/* Closing CTA */}
      <section className="mx-auto mt-28 max-w-5xl px-5">
        <div className="rounded-3xl bg-dusk px-8 py-16 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Try Wakeupsales on your own deals</h2>
          <p className="mx-auto mt-4 max-w-xl text-[#d4d4d4]">The free plan has one pipeline and up to 100 open deals. No trial clock.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <PrimaryCta href={site.signupPath}>Start on the free plan</PrimaryCta>
            <Link href="/compare/" className="inline-flex items-center rounded-lg border border-white/30 px-5 py-3 text-base font-semibold text-white hover:bg-white/10">
              See all comparisons
            </Link>
          </div>
        </div>
      </section>
    </article>
  );
}
