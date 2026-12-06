"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const LEARN = [
  { href: "/blog/", label: "Blog", body: "Listicles and articles on CRM tools and weekly reviews.", mark: "B" },
  { href: "/guides/", label: "Guides", body: "Short how-to steps for your pipeline.", mark: "G" },
  { href: "/templates/", label: "Free templates", body: "Follow-up emails, stages, proposals, checklists.", mark: "T" },
  { href: "/for/", label: "Use cases", body: "Setups for consultants, designers and coaches.", mark: "U" },
];

// Competitor rows. The tile is a letter mark, not the company's logo. Swap in official logo files
// only with permission to use them.
const COMPARE = [
  { href: "/compare/notion/", name: "Notion", note: "Notes and a pipeline on one page", mark: "N", tile: "#111111" },
  { href: "/compare/airtable/", name: "Airtable", note: "Spreadsheet-style base for deals", mark: "A", tile: "#1f6feb" },
  { href: "/compare/google-sheets/", name: "Google Sheets", note: "A sheet used as a pipeline", mark: "S", tile: "#0f9d58" },
  { href: "/compare/trello/", name: "Trello", note: "Cards and columns for deals", mark: "T", tile: "#0052cc" },
  { href: "/compare/monday-com/", name: "monday.com", note: "Boards for work and sales", mark: "M", tile: "#6161ff" },
];

export function ResourcesMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  // Close on a click outside the menu or on Escape.
  useEffect(() => {
    function onDown(e: MouseEvent) {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    }
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  return (
    <div ref={ref} className="relative">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="menu"
        onClick={() => setOpen((v) => !v)}
        className="flex items-center gap-1 text-ink/80 hover:text-ink"
      >
        Resources
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className={`h-4 w-4 transition-transform ${open ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute left-0 top-full z-50 mt-3 w-[30rem] max-w-[calc(100vw-2rem)] overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_rgba(0,0,0,0.12)]"
        >
          <div className="grid grid-cols-2 gap-1 p-3">
            <p className="col-span-2 px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-ink/50">Learn</p>
            {LEARN.map((i) => (
              <Link
                key={i.href}
                role="menuitem"
                href={i.href}
                onClick={() => setOpen(false)}
                className="group flex gap-3 rounded-2xl p-3 hover:bg-card"
              >
                <span aria-hidden className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-dawn-soft text-sm font-bold text-dawn">
                  {i.mark}
                </span>
                <span className="min-w-0">
                  <span className="block text-sm font-semibold text-ink">{i.label}</span>
                  <span className="mt-0.5 block text-xs leading-snug text-ink/60">{i.body}</span>
                </span>
              </Link>
            ))}
          </div>

          <div className="border-t border-line bg-card p-3">
            <p className="px-3 pb-1 pt-2 text-[11px] font-semibold uppercase tracking-wider text-ink/50">Compare with Wakeupsales</p>
            <ul className="grid gap-0.5">
              {COMPARE.map((c) => (
                <li key={c.href}>
                  <Link
                    role="menuitem"
                    href={c.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-3 rounded-2xl px-3 py-2.5 hover:bg-white"
                  >
                    <span
                      aria-hidden
                      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-sm font-bold text-white"
                      style={{ background: c.tile }}
                    >
                      {c.mark}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-sm font-semibold text-ink">{c.name}</span>
                      <span className="block truncate text-xs text-ink/60">{c.note}</span>
                    </span>
                    <span aria-hidden className="text-sm text-ink/40">→</span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link
              href="/compare/"
              onClick={() => setOpen(false)}
              className="mt-2 block rounded-xl px-3 py-2 text-center text-sm font-semibold text-dawn hover:bg-white"
            >
              See all comparisons
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
