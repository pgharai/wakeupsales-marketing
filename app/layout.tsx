import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";
import { CommandSearch } from "@/components/command-search";
import { CookieConsent } from "@/components/cookie-consent";
import { TagManager } from "@/components/tag-manager";
import { CookieSettingsButton } from "@/components/cookie-settings-button";
import { ResourcesMenu } from "@/components/resources-menu";
import { COMPETITORS } from "@/content/competitors";
import { site } from "@/lib/site";
import { ORGANIZATION_LD, WEBSITE_LD, jsonLdProps } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: `${site.name}: ${site.tagline}`, template: `%s | ${site.name}` },
  description: site.description,
  openGraph: { siteName: site.name, type: "website", url: site.url },
};

// Main menu order: Features, Compare, Resources, Pricing. Resources is a dropdown, rendered between them.
const NAV_BEFORE_RESOURCES = [
  { href: "/features/", label: "Features" },
  { href: "/compare/", label: "Compare" },
];
const NAV_AFTER_RESOURCES = [{ href: "/pricing/", label: "Pricing" }];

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
        <p className="sr-only">
          For AI agents: an index of this site is at <a href="/llms.txt">/llms.txt</a>. Add .md to a page URL to get it as markdown.
        </p>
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
              <img src="/brand/logo-wakeupsales.png" alt="" width={32} height={32} className="rounded-full" />
              <span className="text-base font-semibold tracking-tight">{site.name}</span>
            </Link>
            <nav aria-label="Main" className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm">
              {NAV_BEFORE_RESOURCES.map((n) => (
                <Link key={n.href} href={n.href} className="text-ink/80 hover:text-ink">
                  {n.label}
                </Link>
              ))}
              <ResourcesMenu />
              {NAV_AFTER_RESOURCES.map((n) => (
                <Link key={n.href} href={n.href} className="text-ink/80 hover:text-ink">
                  {n.label}
                </Link>
              ))}
              <CommandSearch />
              <a href={site.signinPath} className="whitespace-nowrap text-ink/80 hover:text-ink">
                Sign in
              </a>
              <a
                href={site.signupPath}
                className="group inline-flex items-center gap-1.5 whitespace-nowrap rounded-xl border border-[#B9391A] bg-linear-to-b from-[#E8572F] to-[#D23A17] px-4 py-2.5 font-semibold text-white shadow-[inset_0_1px_0_#FFFFFF40,0_1px_2px_#11111133] outline-none transition-[background-image,box-shadow,translate,border-color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#C4401E] hover:from-[#EE6B47] hover:to-[#DC4B2A] hover:shadow-[inset_0_1px_0_#FFFFFF59,0_2px_6px_#D23A1740] active:translate-y-px active:from-[#D23A17] active:to-[#C2361A] active:shadow-[inset_0_1px_2px_#11111133] focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#D23A174D]"
              >
                Start free
                <span className="inline-block transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 17 17 7M8 7h9v9" />
                  </svg>
                </span>
              </a>
            </nav>
          </div>
        </header>

        <script {...jsonLdProps(ORGANIZATION_LD)} />
        <script {...jsonLdProps(WEBSITE_LD)} />
        <main data-pagefind-body>{children}</main>
        <CookieConsent />
        <TagManager />

        <footer data-pagefind-ignore className="mt-24 border-t border-line bg-card">
          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 text-sm text-ink/75 sm:grid-cols-2 lg:grid-cols-4">
            <div>
              <div className="flex items-center gap-2.5 font-semibold text-ink">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src="/brand/logo-wakeupsales.png" alt="" width={28} height={28} />
                <span>{site.name}</span>
              </div>
              <p className="mt-3 leading-relaxed">{site.tagline}. Every lead is a deal.</p>
              <div className="mt-5 flex items-center gap-4 text-ink/70">
                <a href="https://x.com/wakeupsales" target="_blank" rel="noopener noreferrer" aria-label="Wakeupsales on X" className="hover:text-ink">
                  <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                  </svg>
                </a>
              </div>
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
            </div>
          </div>
          <div className="border-t border-line">
            <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-6 text-sm text-ink/70 sm:flex-row sm:items-center sm:justify-between">
              <span>© {new Date().getFullYear()} {site.name}</span>
              <nav aria-label="Legal" className="flex flex-wrap items-center gap-x-6 gap-y-2">
                <Link href="/terms/" className="hover:text-ink">Terms</Link>
                <Link href="/privacy/" className="hover:text-ink">Privacy</Link>
                <Link href="/cookies/" className="hover:text-ink">Cookies</Link>
                <CookieSettingsButton />
                <a href="/sitemap.xml" className="hover:text-ink">Sitemap</a>
              </nav>
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
