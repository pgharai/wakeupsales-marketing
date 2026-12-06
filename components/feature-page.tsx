import type { ReactNode } from "react";
import { PrimaryCta, SecondaryCta } from "@/components/cta";
import { site } from "@/lib/site";

export type FeatureBlock = { title: string; body: string; points?: string[] };

export function FeaturePage({
  eyebrow,
  title,
  intro,
  visual,
  blocks,
  steps,
  plan,
  chips,
  chipsTitle,
  ctaLabel = "Start on the free plan",
  closing = {
    title: "Start with the free plan",
    body: "One pipeline, no setup. Upgrade when you need more.",
  },
}: {
  eyebrow: string;
  title: string;
  intro: string;
  visual: ReactNode;
  blocks: FeatureBlock[];
  steps: { title: string; body: string }[];
  plan: string;
  chips?: string[];
  chipsTitle?: string;
  ctaLabel?: string;
  closing?: { title: string; body: string };
}) {
  return (
    <>
      <section className="mx-auto grid max-w-6xl items-center gap-14 px-5 pb-20 pt-20 lg:grid-cols-[1fr_1.05fr]">
        <div>
          <p className="text-sm font-semibold text-dawn">{eyebrow}</p>
          <h1 className="mt-4 font-display text-5xl font-bold leading-[1.08] tracking-tight sm:text-6xl">{title}</h1>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-ink/75">{intro}</p>
          <div className="mt-9 flex flex-wrap gap-3">
            <PrimaryCta>{ctaLabel}</PrimaryCta>
            <SecondaryCta href="/pricing/">See plans</SecondaryCta>
          </div>
        </div>
        <div>{visual}</div>
      </section>

      {chips && chips.length > 0 && (
        <section className="border-y border-line bg-card">
          <div className="mx-auto max-w-6xl px-5 py-12">
            {chipsTitle && <h2 className="font-display text-3xl font-bold tracking-tight">{chipsTitle}</h2>}
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {chips.map((c) => (
                <li key={c} className="rounded-full border border-line bg-paper px-4 py-2 text-sm text-ink/85">
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-5 py-24">
        <div className="grid gap-5 md:grid-cols-3">
          {blocks.map((b) => (
            <div key={b.title} className="rounded-3xl border border-line bg-card p-8">
              <h2 className="text-xl font-semibold">{b.title}</h2>
              <p className="mt-3 text-[15px] leading-relaxed text-ink/75">{b.body}</p>
              {b.points && (
                <ul className="mt-5 flex flex-col gap-2.5 text-sm text-ink/80">
                  {b.points.map((p) => (
                    <li key={p} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                      {p}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      <section className="bg-dusk py-24 text-white">
        <div className="mx-auto max-w-6xl px-5">
          <h2 className="font-display text-4xl font-bold tracking-tight">How it works</h2>
          <ol className="mt-12 grid gap-5 md:grid-cols-3">
            {steps.map((s, i) => (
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

      <section className="mx-auto max-w-6xl px-5 py-20">
        <div className="flex flex-col gap-6 rounded-3xl border border-line bg-card p-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-2xl text-ink/80">{plan}</p>
          <SecondaryCta href="/pricing/">Compare plans</SecondaryCta>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-24">
        <div className="rounded-3xl bg-dusk px-8 py-16 text-center text-white">
          <h2 className="font-display text-4xl font-bold tracking-tight">{closing.title}</h2>
          <p className="mx-auto mt-4 max-w-xl text-[#d4d4d4]">{closing.body}</p>
          <div className="mt-9 flex justify-center">
            <PrimaryCta href={site.signupPath}>{ctaLabel}</PrimaryCta>
          </div>
        </div>
      </section>
    </>
  );
}

/** A small, static picture of the board for the pipeline page. Sample data, not a screenshot. */
export function BoardMock() {
  const cols = [
    { name: "Lead", color: "#64748b", cards: ["Contact form", "Website enquiry"] },
    { name: "Contacted", color: "#3b82f6", cards: ["Call booked"] },
    { name: "Proposal", color: "#f59e0b", cards: ["Brand refresh"] },
    { name: "Won", color: "#10b981", cards: ["Website build"] },
  ];
  return (
    <div className="rounded-3xl border border-line bg-card p-5 shadow-[0_24px_60px_rgba(0,0,0,.08)]">
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {cols.map((c) => (
          <div key={c.name} className="rounded-2xl bg-paper p-3">
            <div className="flex items-center gap-2 text-xs font-semibold">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color }} />
              {c.name}
            </div>
            <div className="mt-3 space-y-2">
              {c.cards.map((t) => (
                <div key={t} className="rounded-xl bg-card p-2.5 text-xs font-semibold shadow-sm">{t}</div>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="px-1 pb-1 pt-4 text-xs text-ink/55">Sample data. Drag a card to move it to another stage.</p>
    </div>
  );
}

/** A small picture of the daily next-step list. Sample data. */
export function NextStepsMock() {
  const rows: { tone: string; tag: string; text: string; deal: string }[] = [
    { tone: "bg-[#fbe9e4] text-dawn", tag: "Urgent", text: "Send the first reply or book a call", deal: "Contact form · Ana Ruiz" },
    { tone: "bg-[#fbe9e4] text-dawn", tag: "Urgent", text: "Move it on or follow up. 16 days in Proposal", deal: "Brand refresh" },
    { tone: "bg-[#e3ecd9] text-sage", tag: "On track", text: "Next: Call to confirm scope, Thursday", deal: "Website build" },
  ];
  return (
    <div className="rounded-3xl border border-line bg-card p-6 shadow-[0_24px_60px_rgba(0,0,0,.08)]">
      <p className="text-sm font-semibold">Today</p>
      <ul className="mt-4 flex flex-col gap-3">
        {rows.map((r) => (
          <li key={r.deal + r.text} className="rounded-2xl border border-line bg-paper p-4">
            <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${r.tone}`}>{r.tag}</span>
            <p className="mt-2.5 text-sm font-semibold">{r.text}</p>
            <p className="mt-1 text-xs text-ink/60">{r.deal}</p>
          </li>
        ))}
      </ul>
      <p className="pt-4 text-xs text-ink/55">Sample data. Messages come from the rules in the app.</p>
    </div>
  );
}

/** A small picture of an assistant chat using the MCP tools. Sample text. */
export function AssistantMock() {
  return (
    <div className="flex flex-col gap-4 rounded-3xl border border-line bg-card p-6 shadow-[0_24px_60px_rgba(0,0,0,.08)]">
      <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-dusk px-4 py-3 text-sm text-white">
        Which deals need a follow-up today?
      </div>
      <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-line bg-paper px-4 py-3 text-sm leading-relaxed text-ink/85">
        Two. Brand refresh has been in Proposal for 16 days. Ana Ruiz has no reply to her first message.
        <div className="mt-3 rounded-lg bg-card px-3 py-2 text-xs text-ink/60">Tool: next_steps_today</div>
      </div>
      <div className="ml-auto max-w-[80%] rounded-2xl rounded-br-sm bg-dusk px-4 py-3 text-sm text-white">
        Move Brand refresh to Negotiation and add a task to call Monday.
      </div>
      <div className="max-w-[88%] rounded-2xl rounded-bl-sm border border-line bg-paper px-4 py-3 text-sm leading-relaxed text-ink/85">
        Done. Brand refresh is in Negotiation. The call is on Monday.
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-ink/60">
          <span className="rounded-lg bg-card px-2.5 py-1">move_deal_stage</span>
          <span className="rounded-lg bg-card px-2.5 py-1">add_task</span>
        </div>
      </div>
      <p className="text-xs text-ink/55">Sample conversation. Tool names are the ones the MCP server exposes.</p>
    </div>
  );
}

/** A small picture of the search dialog. Sample data. */
export function SearchMock() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-card shadow-[0_24px_60px_rgba(0,0,0,.08)]">
      <div className="flex items-center gap-3 border-b border-line px-5 py-4">
        <span className="text-ink/50">⌕</span>
        <span className="text-sm text-ink/80">brand</span>
        <span className="ml-auto rounded border border-line px-1.5 py-0.5 text-[11px] text-ink/60">Ctrl K</span>
      </div>
      <div className="px-3 py-3 text-sm">
        <p className="px-2 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-ink/50">Deals</p>
        <div className="rounded-xl bg-paper px-3 py-2.5">
          <p className="font-semibold">Brand refresh</p>
          <p className="text-xs text-ink/60">Proposal · £1,200 · Sam Okafor</p>
        </div>
        <p className="px-2 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-ink/50">Contacts</p>
        <div className="rounded-xl px-3 py-2.5">
          <p className="font-semibold">Ana Ruiz</p>
          <p className="text-xs text-ink/60">ana@example.com</p>
        </div>
        <p className="px-2 pb-1 pt-4 text-[11px] font-semibold uppercase tracking-wider text-ink/50">Pages</p>
        <div className="rounded-xl px-3 py-2.5">
          <p className="font-semibold">Pipeline</p>
          <p className="text-xs text-ink/60">Go to page</p>
        </div>
      </div>
    </div>
  );
}
