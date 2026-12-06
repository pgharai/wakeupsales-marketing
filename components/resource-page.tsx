import Link from "next/link";
import { PrimaryCta, SecondaryCta } from "@/components/cta";
import { inline } from "@/components/blog-article";
import { AssistantMock, BoardMock, NextStepsMock, SearchMock } from "@/components/feature-page";
import { EXTRAS, type Visual } from "@/content/resource-extras";
import type { Resource } from "@/content/resources";
import { site } from "@/lib/site";
import { breadcrumbLd, faqLd, jsonLdProps } from "@/lib/seo";

function VisualFor({ kind, resource }: { kind: Visual; resource: Resource }) {
  if (kind === "board") return <BoardMock />;
  if (kind === "next") return <NextStepsMock />;
  if (kind === "assistant") return <AssistantMock />;
  if (kind === "search") return <SearchMock />;
  // doc: a template preview, using the first copyable block or the first list
  const block = resource.sections.find((s) => s.template)?.template ?? "";
  const lines = block ? block.split("\n").slice(0, 9) : (resource.sections[0]?.bullets ?? []).slice(0, 6);
  return (
    <div className="rounded-3xl border border-line bg-white p-8 shadow-[0_24px_60px_rgba(0,0,0,.08)]">
      <div className="flex items-center gap-2 border-b border-line pb-4">
        <span className="h-2.5 w-2.5 rounded-full bg-dawn" />
        <span className="text-xs font-semibold text-ink/60">Template preview</span>
      </div>
      <div className="mt-5 space-y-2.5 font-mono text-[13px] leading-relaxed text-ink/80">
        {lines.map((l, i) => (
          <p key={i} className={l.trim() === "" ? "h-3" : ""}>{l}</p>
        ))}
      </div>
      <p className="mt-5 text-xs text-ink/55">Sample text. Copy it and change the details.</p>
    </div>
  );
}

export function ResourceArticle({
  crumb,
  crumbHref,
  resource,
  siblings,
}: {
  crumb: string;
  crumbHref: string;
  resource: Resource;
  siblings: Resource[];
}) {
  const extra = EXTRAS[resource.slug];
  const visual: Visual = extra?.visual ?? "board";
  const faq = extra?.faq ?? [];
  const related = siblings.filter((s) => s.slug !== resource.slug).slice(0, 3);

  return (
    <>
      <script
        {...jsonLdProps(
          breadcrumbLd([
            { name: "Home", path: "/" },
            { name: crumb, path: crumbHref },
            { name: resource.title, path: `${crumbHref}${resource.slug}/` },
          ]),
        )}
      />
      {faq.length > 0 && <script {...jsonLdProps(faqLd(faq))} />}
    <article className="pb-24 pt-16">
      {/* Hero */}
      <section className="mx-auto max-w-4xl px-5 text-center">
        <nav aria-label="Breadcrumb" className="mx-auto w-fit rounded-full border border-line bg-white px-4 py-1.5 text-sm text-ink/65">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span className="mx-2 text-ink/35">›</span>
          <Link href={crumbHref} className="hover:text-ink">{crumb}</Link>
        </nav>
        <h1 className="mt-8 font-display text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl">{resource.title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">{resource.intro}</p>
        <div className="mt-9 flex flex-wrap justify-center gap-3">
          <PrimaryCta href={site.signupPath}>Start on the free plan</PrimaryCta>
          <SecondaryCta href="/pricing/">See plans</SecondaryCta>
        </div>
      </section>

      {/* TL;DR */}
      {resource.tldr.length > 0 && (
        <section className="mx-auto mt-10 max-w-3xl px-5">
          <div className="rounded-3xl border border-line bg-white p-7">
            <h2 className="font-display text-lg font-bold">TL;DR</h2>
            <ul className="mt-4 flex flex-col gap-2.5 text-[15px] leading-relaxed text-ink/80">
              {resource.tldr.map((x) => (
                <li key={x} className="flex gap-3">
                  <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-dawn" />
                  <span>{inline(x)}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      )}

      {/* Image */}
      <section className="mx-auto mt-14 max-w-4xl px-5">
        <VisualFor kind={visual} resource={resource} />
        <p className="mt-3 text-center text-xs text-ink/55">Illustration with sample data.</p>
      </section>

      {/* Body */}
      <section className="mx-auto mt-20 max-w-3xl px-5">
        <div className="flex flex-col gap-14">
          {resource.sections.map((s) => (
            <div key={s.heading}>
              <h2 className="font-display text-2xl font-extrabold tracking-tight sm:text-3xl">{s.heading}</h2>
              {s.paragraphs?.map((p) => (
                <p key={p} className="mt-4 leading-relaxed text-ink/80">{inline(p)}</p>
              ))}
              {s.bullets && (
                <ul className="mt-4 flex flex-col gap-2.5 text-[15px] text-ink/80">
                  {s.bullets.map((b) => (
                    <li key={b} className="flex gap-3">
                      <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                      <span>{inline(b)}</span>
                    </li>
                  ))}
                </ul>
              )}
              {s.template && (
                <pre className="mt-5 whitespace-pre-wrap rounded-2xl border border-line bg-white p-6 font-sans text-[15px] leading-relaxed text-ink/85">
                  {s.template}
                </pre>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* FAQ */}
      {faq.length > 0 && (
        <section className="mx-auto mt-28 max-w-3xl px-5">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Common questions</h2>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {faq.map((f) => (
              <div key={f.q} className="py-6">
                <dt className="font-semibold text-ink">{f.q}</dt>
                <dd className="mt-3 leading-relaxed text-ink/75">{f.a}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto mt-24 max-w-5xl px-5">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">More from {crumb.toLowerCase()}</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`${crumbHref}${r.slug}/`} className="block h-full rounded-2xl border border-line bg-white p-5 hover:border-dawn">
                  <span className="font-semibold leading-snug">{r.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink/65">{r.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Closing CTA */}
      <section className="mx-auto mt-28 max-w-5xl px-5">
        <div className="rounded-3xl bg-dusk px-8 py-16 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Try it on your own deals</h2>
          <p className="mx-auto mt-4 max-w-xl text-[#d4d4d4]">The free plan has one pipeline and up to 100 open deals. No trial clock.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <PrimaryCta href={site.signupPath}>Start on the free plan</PrimaryCta>
            <Link href={crumbHref} className="inline-flex items-center rounded-lg border border-white/30 px-5 py-3 text-base font-semibold text-white hover:bg-white/10">
              Back to {crumb.toLowerCase()}
            </Link>
          </div>
        </div>
      </section>
    </article>
    </>
  );
}

export function ResourceIndex({
  title,
  intro,
  basePath,
  items,
  crumb,
}: {
  title: string;
  intro: string;
  basePath: string;
  items: Resource[];
  crumb: string;
}) {
  return (
    <div className="pb-24 pt-20">
      <section className="mx-auto max-w-3xl px-5 text-center">
        <nav aria-label="Breadcrumb" className="mx-auto w-fit rounded-full border border-line bg-white px-4 py-1.5 text-sm text-ink/65">
          <Link href="/" className="hover:text-ink">Home</Link>
          <span className="mx-2 text-ink/35">›</span>
          <span className="text-ink">{crumb}</span>
        </nav>
        <h1 className="mt-8 font-display text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">{title}</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">{intro}</p>
        <div className="mt-9 flex justify-center">
          <PrimaryCta href={site.signupPath}>Start on the free plan</PrimaryCta>
        </div>
      </section>

      <section className="mx-auto mt-20 max-w-6xl px-5">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((r) => (
            <li key={r.slug}>
              <Link
                href={`${basePath}${r.slug}/`}
                className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-colors hover:border-dawn"
              >
                <span className="text-xs font-semibold uppercase tracking-wider text-dawn">{crumb}</span>
                <span className="mt-3 font-display text-xl font-bold leading-snug">{r.title}</span>
                <span className="mt-3 text-[15px] leading-relaxed text-ink/70">{r.description}</span>
                <span className="mt-6 text-sm font-semibold text-ink">Read more →</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
