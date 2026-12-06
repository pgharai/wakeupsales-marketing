"use client";

import { useState } from "react";
import { PLANS, annualSavingPercent } from "@/content/pricing";
import { site } from "@/lib/site";

export function PricingCards() {
  const [annual, setAnnual] = useState(false);

  return (
    <>
      <div className="mt-12 flex justify-center">
        <div role="group" aria-label="Billing period" className="inline-flex rounded-full border border-line bg-card p-1 text-sm">
          <button
            type="button"
            aria-pressed={!annual}
            onClick={() => setAnnual(false)}
            className={`rounded-full px-5 py-2 font-semibold transition-colors ${!annual ? "bg-ink text-paper" : "text-ink/70 hover:text-ink"}`}
          >
            Monthly
          </button>
          <button
            type="button"
            aria-pressed={annual}
            onClick={() => setAnnual(true)}
            className={`flex items-center gap-2 rounded-full px-5 py-2 font-semibold transition-colors ${annual ? "bg-ink text-paper" : "text-ink/70 hover:text-ink"}`}
          >
            Annually
            <span className="rounded-full bg-sage px-2 py-0.5 text-xs font-semibold text-white">save 17%</span>
          </button>
        </div>
      </div>

      <div className="mt-12 grid gap-5 md:grid-cols-3">
        {PLANS.filter((p) => !p.comingLater).map((p) => {
          const price = annual ? p.annual : p.monthly;
          const saving = annualSavingPercent(p);
          return (
            <div
              key={p.id}
              className={`flex flex-col rounded-3xl border bg-card p-8 ${p.highlight ? "border-dawn shadow-[0_24px_60px_rgba(0,0,0,.08)]" : "border-line"}`}
            >
              {p.highlight ? (
                <span className="mb-4 w-fit rounded-full bg-dawn px-3 py-1 text-xs font-semibold text-white">Recommended</span>
              ) : (
                <span className="mb-4 h-[26px]" aria-hidden />
              )}
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="mt-2 min-h-[2.75rem] text-sm leading-relaxed text-ink/70">{p.blurb}</p>
              <div className="mt-6 flex items-baseline gap-1.5">
                <span className="font-display text-5xl font-bold tabular-nums">${price}</span>
                <span className="text-sm text-ink/60">{price === 0 ? "forever" : annual ? "/year" : "/month"}</span>
              </div>
              <p className="mt-2 h-5 text-xs text-ink/60">
                {annual && saving && price ? `Billed yearly. $${p.monthly} a month if billed monthly.` : price ? "Billed monthly." : ""}
              </p>
              <a
                href={site.signupPath}
                className={`mt-7 rounded-lg px-5 py-3 text-center text-sm font-semibold transition-colors ${
                  p.highlight ? "bg-dawn text-white hover:bg-[#b3361a]" : "border border-ink text-ink hover:bg-paper"
                }`}
              >
                {p.cta}
              </a>
              <ul className="mt-8 flex flex-col gap-3 border-t border-line pt-7 text-sm text-ink/80">
                {p.features.map((f) => (
                  <li key={f} className="flex gap-3">
                    <span aria-hidden className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </>
  );
}
