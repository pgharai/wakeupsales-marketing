import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CommandSearch } from "@/components/command-search";
import { ResourcesMenu } from "@/components/resources-menu";
import { COMPETITORS } from "@/content/competitors";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", url: site.url },
};

const NAV = [
  { href: "/features/", label: "Features" },
  { href: "/pricing/", label: "Pricing" },
  { href: "/compare/", label: "Compare" },
];

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
        />
      </head>
      <body className="min-h-screen bg-paper font-sans text-ink antialiased">
        <div className="bg-dusk px-5 py-2 text-center text-sm text-[#e5e5e5]">
          The Free plan has one pipeline and up to 100 open deals, with no trial clock.{" "}
          <Link href="/pricing/" className="font-semibold text-white underline underline-offset-4">
            See plans
          </Link>
        </div>

        <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-3 px-5 py-3.5">
            <Link href="/" aria-label={`${site.name} home`} className="flex items-center gap-2.5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/brand/logo-mark.svg" alt="" width={30} height={30} />
              <span className="text-base font-semibold tracking-tight">{site.name}</span>
            </Link>
            <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {NAV.map((n) => (
                <Link key={n.href} href={n.href} className="text-ink/80 hover:text-ink">
                  {n.label}
                </Link>
              ))}
              <ResourcesMenu />
              <CommandSearch />
              <a
                href={site.signinPath}
                className="whitespace-nowrap rounded-lg bg-dawn px-4 py-2 font-semibold text-white hover:bg-[#b3361a]"
              >
                Sign in
              </a>
            </nav>
          </div>
        </header>

        <main data-pagefind-body>{children}</main>

        <footer data-pagefind-ignore className="mt-24 border-t border-line bg-card">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 text-sm text-ink/75 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="font-semibold text-ink">{site.name}</div>
              <p className="mt-3 leading-relaxed">{site.tagline}. Every lead is a deal.</p>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-semibold text-ink">Product</span>
              <Link href="/features/" className="hover:text-ink">Features</Link>
              <Link href="/pricing/" className="hover:text-ink">Pricing</Link>
              <Link href="/search/" className="hover:text-ink">Search</Link>
              <a href={site.appUrl} className="hover:text-ink">Open the app</a>
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-semibold text-ink">Compare</span>
              <Link href="/compare/" className="hover:text-ink">All comparisons</Link>
              {COMPETITORS.slice(0, 4).map((c) => (
                <Link key={c.slug} href={`/compare/${c.slug}-alternative/`} className="hover:text-ink">
                  {c.name}
                </Link>
              ))}
            </div>
            <div className="flex flex-col gap-2.5">
              <span className="font-semibold text-ink">Learn</span>
              <Link href="/blog/" className="hover:text-ink">Blog</Link>
              <Link href="/guides/" className="hover:text-ink">Guides</Link>
              <Link href="/templates/" className="hover:text-ink">Free templates</Link>
              <Link href="/for/" className="hover:text-ink">Use cases</Link>
              <Link href="/compare/" className="hover:text-ink">Tools compared</Link>
              <a href="/llms.txt" className="hover:text-ink">For AI assistants (llms.txt)</a>
              <span className="pt-4 text-ink/60">© {new Date().getFullYear()} {site.name}</span>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
