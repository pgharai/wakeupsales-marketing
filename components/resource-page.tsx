import Link from "next/link";
import { PrimaryCta, SecondaryCta } from "@/components/cta";
import type { Resource } from "@/content/resources";
import { site } from "@/lib/site";

export function ResourceArticle({
  crumb,
  crumbHref,
  resource,
}: {
  crumb: string;
  crumbHref: string;
  resource: Resource;
}) {
  return (
    <article className="mx-auto max-w-3xl px-5 pb-24 pt-20">
      <p className="text-sm text-ink/60">
        <Link href={crumbHref} className="hover:text-ink">{crumb}</Link>
      </p>
      <h1 className="mt-4 font-display text-4xl font-bold leading-[1.1] tracking-tight sm:text-5xl">{resource.title}</h1>
      <p className="mt-6 text-lg leading-relaxed text-ink/75">{resource.intro}</p>

      <div className="mt-12 flex flex-col gap-12">
        {resource.sections.map((s) => (
          <section key={s.heading}>
            <h2 className="font-display text-2xl font-bold tracking-tight">{s.heading}</h2>
            {s.paragraphs?.map((p) => (
              <p key={p} className="mt-4 leading-relaxed text-ink/80">{p}</p>
            ))}
            {s.bullets && (
              <ul className="mt-4 flex flex-col gap-2.5 text-[15px] text-ink/80">
                {s.bullets.map((b) => (
                  <li key={b} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                    {b}
                  </li>
                ))}
              </ul>
            )}
            {s.template && (
              <pre className="mt-5 whitespace-pre-wrap rounded-2xl border border-line bg-card p-6 font-sans text-[15px] leading-relaxed text-ink/85">
                {s.template}
              </pre>
            )}
          </section>
        ))}
      </div>

      <div className="mt-16 flex flex-col gap-6 rounded-3xl border border-line bg-card p-8 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-md text-ink/80">Set this up in Wakeupsales. The free plan has one pipeline and up to 100 open deals.</p>
        <div className="flex gap-3">
          <PrimaryCta href={site.appUrl}>Start on the free plan</PrimaryCta>
          <SecondaryCta href="/pricing/">See plans</SecondaryCta>
        </div>
      </div>
    </article>
  );
}

export function ResourceIndex({
  title,
  intro,
  basePath,
  items,
}: {
  title: string;
  intro: string;
  basePath: string;
  items: Resource[];
}) {
  return (
    <div className="mx-auto max-w-6xl px-5 pb-24 pt-20">
      <h1 className="font-display text-5xl font-bold tracking-tight sm:text-6xl">{title}</h1>
      <p className="mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">{intro}</p>
      <ul className="mt-14 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {items.map((r) => (
          <li key={r.slug}>
            <Link
              href={`${basePath}${r.slug}/`}
              className="flex h-full flex-col rounded-3xl border border-line bg-card p-7 transition-colors hover:border-dawn"
            >
              <span className="font-display text-xl font-bold leading-snug">{r.title}</span>
              <span className="mt-3 text-[15px] leading-relaxed text-ink/70">{r.description}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
