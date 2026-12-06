"use client";

import { useEffect, useRef, useState } from "react";

type Hit = { url: string; title: string; excerpt: string };

// Pagefind builds its index at build time into /pagefind/. It is loaded at runtime only,
// so the page still builds without the index.
const PAGEFIND_PATH = "/pagefind/pagefind.js";

type PagefindApi = {
  search: (q: string) => Promise<{ results: { data: () => Promise<{ url: string; meta: { title?: string }; excerpt: string }> }[] }>;
};

export function SearchBox() {
  const [query, setQuery] = useState("");
  const [hits, setHits] = useState<Hit[]>([]);
  const [status, setStatus] = useState<"loading" | "ready" | "missing">("loading");
  const apiRef = useRef<PagefindApi | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const mod = (await import(/* webpackIgnore: true */ PAGEFIND_PATH)) as PagefindApi;
        if (!cancelled) {
          apiRef.current = mod;
          setStatus("ready");
        }
      } catch {
        if (!cancelled) setStatus("missing");
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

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
      const data = await Promise.all(res.results.slice(0, 20).map((r) => r.data()));
      if (cancelled) return;
      setHits(
        data.map((d) => ({ url: d.url, title: d.meta.title ?? d.url, excerpt: d.excerpt })),
      );
    }, 120);
    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [query, status]);

  return (
    <div>
      <label htmlFor="site-search" className="sr-only">Search the site</label>
      <input
        id="site-search"
        type="search"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search pricing, comparisons, features"
        className="w-full rounded-lg border border-stone-300 bg-white px-4 py-3 text-base outline-none focus:border-ink"
        disabled={status === "missing"}
      />
      {status === "loading" && <p className="mt-3 text-sm text-stone-500">Loading search…</p>}
      {status === "missing" && (
        <p className="mt-3 text-sm text-stone-500">Search is not available in this build. Browse the pages in the header instead.</p>
      )}
      {status === "ready" && query.trim().length >= 2 && hits.length === 0 && (
        <p className="mt-3 text-sm text-stone-500">No pages match “{query.trim()}”.</p>
      )}
      <ul className="mt-6 flex flex-col gap-5">
        {hits.map((h) => (
          <li key={h.url}>
            <a href={h.url} className="text-lg font-semibold text-ink underline-offset-4 hover:underline">{h.title}</a>
            <p className="mt-1 text-sm text-stone-600" dangerouslySetInnerHTML={{ __html: h.excerpt }} />
          </li>
        ))}
      </ul>
    </div>
  );
}
