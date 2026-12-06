"use client";

import { useEffect, useRef, useState } from "react";

// Global search, opened with Ctrl K or Cmd K from any page. The index is built by Pagefind at
// build time and loaded only when the dialog opens, so pages stay light.
const PAGEFIND_PATH = "/pagefind/pagefind.js";

type Hit = { url: string; title: string; excerpt: string };
type PagefindApi = {
  search: (q: string) => Promise<{ results: { data: () => Promise<{ url: string; meta: { title?: string }; excerpt: string }> }[] }>;
};

export function CommandSearch() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [status, setStatus] = useState<"idle" | "loading" | "ready" | "missing">("idle");
  const [mac, setMac] = useState(false);
  const apiRef = useRef<PagefindApi | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Show the right modifier key label after mount, so server and client markup match.
  useEffect(() => {
    setMac(/Mac|iPhone|iPad/.test(navigator.platform));
  }, []);

  // Ctrl K / Cmd K toggles the dialog from anywhere on the page.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((v) => !v);
      } else if (e.key === "Escape") {
        setOpen(false);
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // Load the index the first time the dialog opens.
  useEffect(() => {
    if (!open || status !== "idle") return;
    setStatus("loading");
    (async () => {
      try {
        const mod = (await import(/* webpackIgnore: true */ PAGEFIND_PATH)) as PagefindApi;
        apiRef.current = mod;
        setStatus("ready");
      } catch {
        setStatus("missing");
      }
    })();
  }, [open, status]);

  useEffect(() => {
    if (open) {
      setTimeout(() => inputRef.current?.focus(), 0);
    } else {
      setQuery("");
      setHits([]);
    }
  }, [open]);

  useEffect(() => {
    const q = query.trim();
    const api = apiRef.current;
    if (!api || q.length < 2) {
      setHits([]);
      return;
    }
    let cancelled = false;
    const timer = setTimeout(async () => {
      const res = await api.search(q);
      const data = await Promise.all(res.results.slice(0, 12).map((r) => r.data()));
      if (cancelled) return;
      setHits(data.map((d) => ({ url: d.url, title: d.meta.title ?? d.url, excerpt: d.excerpt })));
    }, 120);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, status]);

  return (
    <>
      {/* Icon-only trigger. Ctrl K or Cmd K still opens the search from anywhere. */}
      <button
        type="button"
        onClick={() => setOpen(true)}
        title={`Search (${mac ? "⌘K" : "Ctrl K"})`}
        className="flex h-9 w-9 items-center justify-center rounded-lg border border-line bg-white text-ink/70 shadow-sm transition-colors hover:text-ink"
        aria-label="Search the site"
      >
        <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="11" cy="11" r="7" />
          <path d="m20 20-4.2-4.2" />
        </svg>
      </button>

      {open && (
        <div className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-24" onClick={() => setOpen(false)}>
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Search"
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"
          >
            <div className="flex items-center gap-3 border-b border-line px-4">
              <span aria-hidden className="text-ink/50">⌕</span>
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search pages, comparisons, guides"
                className="h-14 flex-1 bg-transparent text-base outline-none"
                aria-label="Search the site"
              />
              <kbd className="rounded border border-line px-1.5 py-0.5 font-mono text-[11px] text-ink/50">Esc</kbd>
            </div>

            <div className="max-h-[60vh] overflow-y-auto p-2">
              {status === "loading" && <p className="px-3 py-6 text-sm text-ink/60">Loading search…</p>}
              {status === "missing" && (
                <p className="px-3 py-6 text-sm text-ink/60">Search is not available in this build. Use the menu instead.</p>
              )}
              {status === "ready" && query.trim().length < 2 && (
                <p className="px-3 py-6 text-sm text-ink/60">Type at least two letters. Try “pricing” or “hubspot”.</p>
              )}
              {status === "ready" && query.trim().length >= 2 && hits.length === 0 && (
                <p className="px-3 py-6 text-sm text-ink/60">No pages match “{query.trim()}”.</p>
              )}
              <ul>
                {hits.map((h) => (
                  <li key={h.url}>
                    <a href={h.url} onClick={() => setOpen(false)} className="block rounded-xl px-3 py-3 hover:bg-card">
                      <span className="block text-sm font-semibold text-ink">{h.title}</span>
                      <span className="mt-1 block text-sm text-ink/65" dangerouslySetInnerHTML={{ __html: h.excerpt }} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
