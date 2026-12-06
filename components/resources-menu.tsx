"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const ITEMS = [
  { href: "/blog/", label: "Blog", body: "Listicles and articles on CRM tools, pricing and weekly reviews." },
  { href: "/guides/", label: "Guides", body: "Short how-to steps for setting up and running your pipeline." },
  { href: "/templates/", label: "Free templates", body: "Follow-up emails, pipeline stages, proposal outline and checklists." },
  { href: "/for/", label: "Use cases", body: "Setups for consultants, designers, coaches and photographers." },
  { href: "/compare/", label: "Tools compared", body: "Spreadsheets, Notion, Airtable, Trello and monday.com against Wakeupsales." },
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
        <span aria-hidden className={`text-xs transition-transform ${open ? "rotate-180" : ""}`}>▾</span>
      </button>

      {open && (
        <div
          role="menu"
          className="absolute right-0 top-full z-50 mt-3 w-72 overflow-hidden rounded-2xl border border-line bg-white p-2 shadow-xl"
        >
          {ITEMS.map((i) => (
            <Link
              key={i.href}
              role="menuitem"
              href={i.href}
              onClick={() => setOpen(false)}
              className="block rounded-xl px-4 py-3 hover:bg-card"
            >
              <span className="block text-sm font-semibold text-ink">{i.label}</span>
              <span className="mt-0.5 block text-sm text-ink/65">{i.body}</span>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
