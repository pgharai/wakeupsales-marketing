import { AgentSetup } from "@/components/agent-setup";
import { PrimaryCta, SecondaryCta } from "@/components/cta";
import { COMPETITORS } from "@/content/competitors";
import { PLANS } from "@/content/pricing";
import { site } from "@/lib/site";
import type { Metadata } from "next";
import { faqLd, jsonLdProps, pageAlternates } from "@/lib/seo";

export const metadata: Metadata = {
  ...pageAlternates("/"),
};

const FAQ = [
  {
    q: "Who is it for?",
    a: "A solo operator or a team of up to three: a consultant, a freelancer, a coach, or a founder with a very small team. Teams of four or more will usually get more from a team CRM.",
  },
  {
    q: "Is there a free plan?",
    a: "Yes. The Free plan includes one pipeline and up to 100 open deals.",
  },
  {
    q: "How does the AI assistant connect?",
    a: "On Pro, Wakeupsales runs an MCP server. Any AI assistant that supports MCP can list your deals, log a call, and move a deal to another stage.",
  },
  {
    q: "Can I take my data out?",
    a: "Yes. Solo and Pro export every deal to a CSV file.",
  },
];

const STAGES = [
  { name: "Lead", color: "#64748b", deals: [["Contact form", "Ana Ruiz"], ["Website enquiry", "Sam Okafor"]] },
  { name: "Contacted", color: "#3b82f6", deals: [["Call booked", "Thursday, 10:00"]] },
  { name: "Proposal", color: "#f59e0b", deals: [["Brand refresh", "Sent 3 days ago"]] },
  { name: "Won", color: "#10b981", deals: [["Website build", "Signed 4 Dec"]] },
];

const FEATURES = [
  {
    title: "A board you can read at a glance",
    points: [
      "Stages run left to right, with the value and deal count in each column",
      "Drag a deal to its next stage, or add one straight from the column",
      "Rename stages, change colors, and set win chances",
    ],
  },
  {
    title: "A next step on every deal",
    points: [
      "Overdue tasks and quiet deals are listed first",
      "The daily list is ready when you open the app",
      "Stage changes go on the deal's timeline",
    ],
  },
  {
    title: "An assistant with your pipeline",
    points: [
      "On Pro, an MCP server for any AI assistant that supports MCP",
      "Ask what needs following up, and it answers from your real deals",
      "Create and update deals by chat",
    ],
  },
  {
    title: "More than one pipeline",
    points: [
      "Keep separate pipelines for different kinds of work",
      "Set one as the default for new leads",
      "Export every deal to CSV on Solo and Pro",
    ],
  },
];

const STEPS = [
  { title: "Add the lead", body: "A title is enough. Add the rest later." },
  { title: "Move it when it moves", body: "Every stage change goes on the deal's timeline." },
  { title: "Work the next step", body: "Close the deal as won or lost when it ends." },
];

export default function HomePage() {
  return (
    <>
      <script {...jsonLdProps(faqLd(FAQ))} />
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-16 lg:grid-cols-[1fr_1.05fr] lg:pt-24">
        <div>
          <span className="inline-flex items-center rounded-full bg-dawn-soft px-3.5 py-1.5 text-sm font-semibold text-dawn">
            For solo businesses and small teams
          </span>
          <h1 className="mt-6 font-display text-5xl font-bold leading-[1.06] tracking-tight sm:text-6xl">
            A CRM for solo businesses and small teams
          </h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">
            Wakeupsales keeps every lead in one pipeline. Each deal shows its next step and flags the ones that have gone
            quiet. Your AI assistant can read the pipeline and update it, so you spend less time on admin.
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <PrimaryCta>Start on the free plan</PrimaryCta>
            <SecondaryCta href="/pricing/">View pricing</SecondaryCta>
          </div>
          <AgentSetup />
          <p className="mt-4 text-sm text-ink/60">Free plan: one pipeline, up to 100 open deals. No trial clock.</p>
        </div>

        <div className="relative">
          <div className="rounded-3xl border border-line bg-card p-5 shadow-[0_24px_60px_rgba(0,0,0,.08)]">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {STAGES.map((s) => (
                <div key={s.name} className="rounded-2xl bg-paper p-3">
                  <div className="flex items-center gap-2 text-xs font-semibold">
                    <span className="h-2.5 w-2.5 rounded-full" style={{ background: s.color }} />
                    {s.name}
                  </div>
                  <div className="mt-3 space-y-2">
                    {s.deals.map(([title, note]) => (
                      <div key={title} className="rounded-xl bg-card p-2.5 shadow-sm">
                        <div className="text-xs font-semibold">{title}</div>
                        <div className="mt-0.5 text-[11px] text-ink/60">{note}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <p className="px-1 pb-1 pt-4 text-xs text-ink/55">Sample data. Stages and colors are set in your settings.</p>
          </div>
          <div className="absolute -left-3 top-8 hidden rounded-xl border border-line bg-card px-3.5 py-2.5 text-xs shadow-md sm:block">
            <span className="font-semibold text-dawn">Next step</span>
            <div className="mt-0.5 text-ink/75">Call booked for Thursday</div>
          </div>
          <div className="absolute -right-3 bottom-10 hidden rounded-xl border border-line bg-card px-3.5 py-2.5 text-xs shadow-md sm:block">
            <span className="font-semibold text-sage">Quiet deal</span>
            <div className="mt-0.5 text-ink/75">Pricing sent, no reply for 9 days</div>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-card">
        <div className="mx-auto grid max-w-6xl gap-6 px-5 py-8 text-sm text-ink/75 sm:grid-cols-3">
          <p><span className="font-semibold text-ink">Free to start.</span> One pipeline and 100 open deals, no trial clock.</p>
          <p><span className="font-semibold text-ink">Your data stays yours.</span> Solo and Pro export every deal to CSV.</p>
          <p><span className="font-semibold text-ink">Solo or a small team, not a sales department.</span> Built for the owner and a very small team, not a sales department.</p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="max-w-2xl">
          <h2 className="font-display text-4xl font-bold tracking-tight">Follow-ups slip when they live in your head</h2>
          <p className="mt-5 text-lg leading-relaxed text-ink/75">
            A sales manager would notice the proposal that has sat for two weeks. On your own, nobody does. Most CRMs ask
            you to set up fields and automations before you see any value. Wakeupsales starts with a title, and the
            pipeline shows what moved, what is stuck, and what to do next.
          </p>
        </div>
      </section>

      <section className="bg-dusk py-24 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl font-bold tracking-tight">How a deal moves through the app</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.title} className="rounded-2xl border border-white/10 bg-white/[0.04] p-7">
                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-dawn text-sm font-bold text-white">
                  {i + 1}
                </span>
                <p className="mt-5 text-lg font-semibold">{s.title}</p>
                <p className="mt-2 text-[15px] leading-relaxed text-[#d4d4d4]">{s.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="font-display text-4xl font-bold tracking-tight">What you get</h2>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {FEATURES.map((f) => (
            <div key={f.title} className="rounded-2xl border border-line bg-card p-8">
              <h3 className="text-xl font-semibold">{f.title}</h3>
              <ul className="mt-5 flex flex-col gap-3 text-[15px] text-ink/80">
                {f.points.map((p) => (
                  <li key={p} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                    {p}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <h2 className="font-display text-4xl font-bold tracking-tight">Comparisons</h2>
        <p className="mt-4 max-w-2xl text-ink/75">
          Each page compares one tool with Wakeupsales, with the vendor&apos;s price and the date we checked it. Each one
          also says when the other tool is the better choice.
        </p>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {COMPETITORS.map((c) => (
            <li key={c.slug}>
              <a
                href={`/compare/${c.slug}-alternative/`}
                className="block h-full rounded-2xl border border-line bg-card p-5 transition-colors hover:border-dawn"
              >
                <span className="font-semibold">{c.name}</span>
                <span className="mt-1.5 block text-sm text-ink/65">Compare plans and features</span>
              </a>
            </li>
          ))}
        </ul>
      </section>

      <section className="bg-card py-24">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl font-bold tracking-tight">Plans</h2>
          <p className="mt-4 text-ink/75">Start free. Move up when you need unlimited deals or an AI assistant.</p>
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {PLANS.filter((p) => !p.comingLater).map((p) => (
              <div
                key={p.id}
                className={`flex flex-col rounded-2xl border bg-paper p-7 ${p.highlight ? "border-dawn shadow-[0_14px_34px_rgba(90,60,30,.12)]" : "border-line"}`}
              >
                {p.highlight && (
                  <span className="mb-4 w-fit rounded-full bg-dawn px-3 py-1 text-xs font-semibold text-white">Recommended</span>
                )}
                <div className="font-semibold">{p.name}</div>
                <div className="mt-3 font-display text-4xl font-bold">
                  ${p.monthly}
                  <span className="font-sans text-base font-normal text-ink/60">/mo</span>
                </div>
                <p className="mt-3 text-sm leading-relaxed text-ink/75">{p.blurb}</p>
                <ul className="mt-6 flex flex-col gap-2.5 text-sm text-ink/80">
                  {p.features.slice(0, 4).map((f) => (
                    <li key={f} className="flex gap-2.5">
                      <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                      {f}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <SecondaryCta href="/pricing/">Compare all plans</SecondaryCta>
            <span className="text-sm text-ink/60">Pro+ (Gmail import, Chrome capture, calendar sync) is coming later.</span>
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-24 lg:grid-cols-[0.8fr_1.2fr]">
        <h2 className="font-display text-4xl font-bold tracking-tight">Questions</h2>
        <dl className="divide-y divide-line border-y border-line">
          {FAQ.map((f) => (
            <div key={f.q} className="py-6">
              <dt className="font-semibold">{f.q}</dt>
              <dd className="mt-2 text-[15px] leading-relaxed text-ink/75">{f.a}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="rounded-3xl bg-dusk px-8 py-16 text-center text-white">
          <h2 className="font-display text-4xl font-bold tracking-tight">Start with the free plan</h2>
          <p className="mx-auto mt-4 max-w-xl text-[#d4d4d4]">One pipeline, no setup. Upgrade when you need more.</p>
          <div className="mt-9 flex justify-center">
            <PrimaryCta href={site.signupPath}>Start on the free plan</PrimaryCta>
          </div>
        </div>
      </section>
    </>
  );
}
