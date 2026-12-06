import Link from "next/link";
import type { ReactNode } from "react";
import { ArticleToc } from "@/components/article-toc";
import { AiSummary } from "@/components/ai-summary";
import { PrimaryCta, SecondaryCta } from "@/components/cta";
import { AssistantMock, BoardMock, NextStepsMock, SearchMock } from "@/components/feature-page";
import { type Block, type BlogPost, POSTS } from "@/content/blog";
import { site } from "@/lib/site";

// Stable anchor id for a heading, and plain text with links removed.
export function headingId(s: string): string {
  return s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}
function plainText(s: string): string {
  return s.replace(/\[([^\]]+)\]\([^)]+\)/g, "$1");
}

// Turns "[text](url)" into links. Internal links use next/link, external ones open the same tab.
export function inline(text: string): ReactNode[] {
  const parts: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) parts.push(text.slice(last, m.index));
    const [, label, href] = m;
    const cls = "font-semibold text-dawn underline underline-offset-4 hover:text-[#b3361a]";
    parts.push(
      href.startsWith("/") ? (
        <Link key={i++} href={href} className={cls}>{label}</Link>
      ) : (
        <a key={i++} href={href} className={cls} rel="noopener">{label}</a>
      ),
    );
    last = m.index + m[0].length;
  }
  if (last < text.length) parts.push(text.slice(last));
  return parts;
}

type VisualKind = "board" | "next" | "assistant" | "search";

function Visual({ kind }: { kind: VisualKind }) {
  if (kind === "board") return <BoardMock />;
  if (kind === "next") return <NextStepsMock />;
  if (kind === "assistant") return <AssistantMock />;
  return <SearchMock />;
}

// Cover in the Supademo style: one image as the background, with the article title on top of it.
// Coral cover, Supademo style: a bold coral background with soft light spots, the title on top,
// and the product mock on a white card at the bottom.
function CoverBanner({ title, kind }: { title: string; kind: VisualKind }) {
  return (
    <figure
      className="relative aspect-[16/10] overflow-hidden rounded-3xl text-white sm:aspect-[16/9]"
      style={{
        background: "#ff6a4d",
        backgroundImage:
          "radial-gradient(circle at 15% 10%, #ffb199, transparent 55%), radial-gradient(circle at 90% 90%, #c93a1f, transparent 60%)",
      }}
    >
      <figcaption className="absolute inset-x-0 top-0 p-7 sm:p-10">
        <h1 className="max-w-md font-display text-2xl font-extrabold leading-[1.15] tracking-tight text-white drop-shadow-sm sm:text-3xl">
          {title}
        </h1>
      </figcaption>
      <div className="absolute inset-x-[7%] bottom-0 top-[38%] overflow-hidden rounded-t-xl bg-white p-5 shadow-[0_-2px_30px_rgba(0,0,0,0.2)] sm:top-[40%]">
        <div aria-hidden className="pointer-events-none origin-top scale-[0.9] [&>*]:w-full">
          <Visual kind={kind} />
        </div>
      </div>
    </figure>
  );
}

function Blocks({ blocks }: { blocks: Block[] }) {
  return (
    <div className="flex flex-col gap-6 text-[17px] leading-relaxed text-ink/80">
      {blocks.map((b, i) => {
        if (b.t === "answer") {
          return (
            <p key={i} className="rounded-2xl border border-line bg-card p-6 text-[17px] leading-relaxed text-ink">
              {inline(b.x)}
            </p>
          );
        }
        if (b.t === "p") return <p key={i}>{inline(b.x)}</p>;
        if (b.t === "h2") return <h2 key={i} id={headingId(b.x)} className="scroll-mt-28 mt-6 font-display text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">{b.x}</h2>;
        if (b.t === "h3") return <h3 key={i} className="mt-2 font-display text-xl font-bold text-ink">{b.x}</h3>;
        if (b.t === "ul")
          return (
            <ul key={i} className="flex flex-col gap-2.5 text-[16px]">
              {b.items.map((x) => (
                <li key={x} className="flex gap-3">
                  <span aria-hidden className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sage" />
                  <span>{inline(x)}</span>
                </li>
              ))}
            </ul>
          );
        if (b.t === "ol")
          return (
            <ol key={i} className="flex list-decimal flex-col gap-2.5 pl-6 text-[16px] marker:font-semibold marker:text-ink">
              {b.items.map((x) => (
                <li key={x} className="pl-1">{inline(x)}</li>
              ))}
            </ol>
          );
        return (
          <figure key={i} className="my-4">
            <div role="img" aria-label={b.caption}>
              <Visual kind={b.kind} />
            </div>
            <figcaption className="mt-3 text-center text-xs text-ink/55">{b.caption}</figcaption>
          </figure>
        );
      })}
    </div>
  );
}

const KIND_LABEL: Record<BlogPost["kind"], string> = { listicle: "Listicle", article: "Article" };

export function BlogArticle({ post }: { post: BlogPost }) {
  const related = POSTS.filter((p) => p.slug !== post.slug && p.category === post.category).concat(
    POSTS.filter((p) => p.slug !== post.slug && p.category !== post.category),
  ).slice(0, 3);
  const dateLabel = new Date(`${post.date}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });
  const headings = post.body
    .filter((b): b is Extract<Block, { t: "h2" }> => b.t === "h2")
    .map((b) => ({ id: headingId(b.x), label: plainText(b.x) }));
  const coverKind: VisualKind = post.body.find((b): b is Extract<Block, { t: "visual" }> => b.t === "visual")?.kind ?? "board";
  const summary = <AiSummary title={post.title} url={`${site.url}/blog/${post.slug}/`} tldr={post.tldr.map(plainText)} />;

  return (
    <article className="pb-24 pt-12">
      <div className="mx-auto max-w-6xl px-5 lg:grid lg:grid-cols-[minmax(0,1fr)_16rem] lg:gap-14">
        {/* Main column */}
        <div className="min-w-0 max-w-3xl">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-ink/65">
            <Link href="/" className="hover:text-ink">Home</Link>
            <span className="text-ink/35">›</span>
            <Link href="/blog/" className="hover:text-ink">Blog</Link>
            <span className="text-ink/35">›</span>
            <span className="text-ink">{post.category}</span>
          </nav>

          <div className="mt-7">
            <CoverBanner title={post.title} kind={coverKind} />
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink/65">
            <span className="font-semibold text-ink">{post.author}</span>
            <span aria-hidden>·</span>
            <time dateTime={post.date}>{dateLabel}</time>
            <span aria-hidden>·</span>
            <span className="rounded-full border border-line bg-white px-3 py-0.5 text-xs font-semibold text-ink/75">{post.category}</span>
            <span className="rounded-full bg-dawn-soft px-3 py-0.5 text-xs font-semibold text-dawn">{KIND_LABEL[post.kind]}</span>
            <span aria-hidden>·</span>
            <span>{post.readMinutes} min read</span>
          </div>
          <p className="mt-6 text-lg leading-relaxed text-ink/75">{post.excerpt}</p>

          {/* TL;DR */}
          <section className="mt-10">
            <div className="rounded-3xl border border-line bg-white p-7">
              <h2 className="font-display text-lg font-bold">TL;DR</h2>
              <ul className="mt-4 flex flex-col gap-2.5 text-[15px] leading-relaxed text-ink/80">
                {post.tldr.map((x) => (
                  <li key={x} className="flex gap-3">
                    <span aria-hidden className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-dawn" />
                    <span>{inline(x)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* On small screens the summary sits here, since the sidebar is hidden */}
          <section className="mt-8 rounded-3xl border border-line bg-card p-7 lg:hidden">{summary}</section>

          {/* Body */}
          <section className="mt-12">
            {/* The first illustration is the cover, so it is not repeated in the body. */}
            <Blocks blocks={post.body.filter((_, i, all) => i !== all.findIndex((b) => b.t === "visual"))} />
          </section>

          {/* FAQ */}
          {post.faq.length > 0 && (
            <section className="mt-24">
              <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">FAQ</h2>
              <dl className="mt-10 divide-y divide-line border-y border-line">
                {post.faq.map((f) => (
                  <div key={f.q} className="py-6">
                    <dt className="font-semibold text-ink">{f.q}</dt>
                    <dd className="mt-3 leading-relaxed text-ink/75">{f.a}</dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>

        {/* Sidebar: contents and summary, sticky on large screens */}
        <aside className="hidden lg:block">
          <div className="sticky top-28 flex flex-col gap-10">
            {headings.length > 0 && <ArticleToc items={headings} />}
            <div className="border-t border-line pt-8">{summary}</div>
          </div>
        </aside>
      </div>

      {/* Related */}
      {related.length > 0 && (
        <section className="mx-auto mt-24 max-w-5xl px-5">
          <h2 className="font-display text-2xl font-extrabold tracking-tight">Keep reading</h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug}>
                <Link href={`/blog/${r.slug}/`} className="block h-full rounded-2xl border border-line bg-white p-5 hover:border-dawn">
                  <span className="text-xs font-semibold uppercase tracking-wider text-dawn">{r.category}</span>
                  <span className="mt-2 block font-semibold leading-snug">{r.title}</span>
                  <span className="mt-2 block text-sm leading-relaxed text-ink/65">{r.excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Closing CTA */}
      <section className="mx-auto mt-28 max-w-5xl px-5">
        <div className="rounded-3xl bg-dusk px-8 py-16 text-center text-white">
          <h2 className="font-display text-3xl font-extrabold tracking-tight sm:text-4xl">Put it into practice</h2>
          <p className="mx-auto mt-4 max-w-xl text-[#d4d4d4]">The free plan has one pipeline and up to 100 open deals. No trial clock.</p>
          <div className="mt-9 flex flex-wrap justify-center gap-3">
            <PrimaryCta href={site.signupPath}>Start on the free plan</PrimaryCta>
            <SecondaryCta href="/blog/">More articles</SecondaryCta>
          </div>
        </div>
      </section>
    </article>
  );
}

export function BlogIndex() {
  const [featured, ...rest] = POSTS;
  const dateOf = (d: string) => new Date(`${d}T00:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

  return (
    <div className="pb-24 pt-20">
      <section className="mx-auto max-w-3xl px-5 text-center">
        <h1 className="font-display text-5xl font-extrabold leading-[1.08] tracking-tight sm:text-6xl">The Wakeupsales Blog</h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg leading-relaxed text-ink/75">
          Practical articles and lists for solo operators and very small teams: pipelines, follow-ups, weekly reviews and the tools that help.
        </p>
      </section>

      {/* Featured */}
      <section className="mx-auto mt-16 max-w-6xl px-5">
        <Link href={`/blog/${featured.slug}/`} className="grid gap-8 rounded-3xl border border-line bg-white p-7 transition-colors hover:border-dawn md:grid-cols-2 md:p-10">
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
              <span className="rounded-full bg-dawn-soft px-3 py-0.5 text-dawn">{featured.category}</span>
              <span className="text-ink/55">{KIND_LABEL[featured.kind]}</span>
            </div>
            <h2 className="mt-5 font-display text-3xl font-extrabold leading-tight tracking-tight">{featured.title}</h2>
            <p className="mt-4 leading-relaxed text-ink/70">{featured.excerpt}</p>
            <p className="mt-6 text-sm text-ink/60">{featured.author} · {dateOf(featured.date)} · {featured.readMinutes} min read</p>
          </div>
          <div className="self-center" role="img" aria-label="A pipeline board with sample deals across its stages">
            <Visual kind="board" />
          </div>
        </Link>
      </section>

      {/* All posts */}
      <section className="mx-auto mt-14 max-w-6xl px-5">
        <h2 className="font-display text-2xl font-extrabold tracking-tight">All articles</h2>
        <ul className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((p) => (
            <li key={p.slug}>
              <Link href={`/blog/${p.slug}/`} className="flex h-full flex-col rounded-3xl border border-line bg-white p-7 transition-colors hover:border-dawn">
                <span className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-dawn">
                  {p.category}
                  <span className="text-ink/40">·</span>
                  <span className="normal-case tracking-normal text-ink/55">{KIND_LABEL[p.kind]}</span>
                </span>
                <span className="mt-3 font-display text-xl font-bold leading-snug">{p.title}</span>
                <span className="mt-3 text-[15px] leading-relaxed text-ink/70">{p.excerpt}</span>
                <span className="mt-6 text-sm text-ink/60">{dateOf(p.date)} · {p.readMinutes} min read</span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
