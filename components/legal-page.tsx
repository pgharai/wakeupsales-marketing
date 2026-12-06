import type { LegalDoc } from "@/content/legal";
import { legal, legalReady } from "@/lib/legal";

export function LegalPage({ doc }: { doc: LegalDoc }) {
  const updated = new Date(`${legal.lastUpdated}T00:00:00Z`).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-16">
      {!legalReady && (
        <p className="mb-8 rounded-xl border border-dawn/40 bg-dawn-soft px-4 py-3 text-sm text-ink">
          Draft: company details are still being added before launch. Do not publish this page until the draft notice is gone.
        </p>
      )}
      <h1 className="font-display text-4xl font-extrabold tracking-tight sm:text-5xl">{doc.title}</h1>
      <p className="mt-4 text-sm text-ink/60">Last updated {updated}</p>
      <p className="mt-8 text-lg leading-relaxed text-ink/75">{doc.intro}</p>

      <div className="mt-12 flex flex-col gap-10">
        {doc.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display text-2xl font-extrabold tracking-tight">{s.heading}</h2>
            {s.paragraphs.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-ink/80">
                {p}
              </p>
            ))}
            {s.bullets && (
              <ul className="mt-4 flex list-disc flex-col gap-2 pl-6 leading-relaxed text-ink/80">
                {s.bullets.map((b) => (
                  <li key={b}>{b}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </div>
    </article>
  );
}
