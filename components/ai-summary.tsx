"use client";

import { useState } from "react";

// "Summarize post with AI". Each icon opens that assistant in a new tab with the article URL and
// its TL;DR already in the prompt box (the q parameter). The same prompt is copied to the clipboard
// as a fallback. Gemini has no verified prefill link, so its prompt is copied and the reader pastes it.
const ASSISTANTS = [
  { label: "ChatGPT", href: "https://chatgpt.com/", prefill: "https://chatgpt.com/?q=", icon: "ChatGPT" },
  { label: "Claude", href: "https://claude.ai/new", prefill: "https://claude.ai/new?q=", icon: "Claude" },
  { label: "Perplexity", href: "https://www.perplexity.ai/", prefill: "https://www.perplexity.ai/?q=", icon: "Perplexity" },
  { label: "Gemini", href: "https://gemini.google.com/app", prefill: null, icon: "Gemini" },
];

function Glyph({ name }: { name: string }) {
  // Simple geometric marks in the page colours. They stand in for each brand's logo.
  const common = "h-7 w-7";
  if (name === "ChatGPT")
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
        <circle cx="12" cy="12" r="8.5" />
        <circle cx="12" cy="12" r="3.5" />
      </svg>
    );
  if (name === "Claude")
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M12 3v18M4.2 7.5l15.6 9M4.2 16.5l15.6-9" />
      </svg>
    );
  if (name === "Perplexity")
    return (
      <svg viewBox="0 0 24 24" className={common} aria-hidden fill="none" stroke="currentColor" strokeWidth="1.6">
        <path d="M4 12h16M12 4v16M6.3 6.3l11.4 11.4M17.7 6.3L6.3 17.7" />
      </svg>
    );
  return (
    <svg viewBox="0 0 24 24" className={common} aria-hidden fill="currentColor">
      <path d="M12 2c.6 5.2 4.8 9.4 10 10-5.2.6-9.4 4.8-10 10-.6-5.2-4.8-9.4-10-10 5.2-.6 9.4-4.8 10-10z" />
    </svg>
  );
}

type Assistant = (typeof ASSISTANTS)[number];

export function AiSummary({ title, url, tldr }: { title: string; url: string; tldr: string[] }) {
  const [status, setStatus] = useState<string>("");
  const prompt = `Summarize this article and keep its key points.\n\nTitle: ${title}\nURL: ${url}\n\nTL;DR:\n${tldr.map((t) => `- ${t}`).join("\n")}`;

  async function go(a: Assistant) {
    // Copy first, so the prompt is on the clipboard even if the assistant ignores the prefill.
    let copied = false;
    try {
      await navigator.clipboard.writeText(prompt);
      copied = true;
    } catch {
      copied = false;
    }
    const href = a.prefill ? a.prefill + encodeURIComponent(prompt) : a.href;
    window.open(href, "_blank", "noopener,noreferrer");
    if (a.prefill) setStatus(`Sent the summary to ${a.label}.`);
    else setStatus(copied ? `Prompt copied. Paste it into ${a.label}.` : `Open ${a.label} and paste the prompt.`);
    setTimeout(() => setStatus(""), 3000);
  }

  return (
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-ink/55">Summarize post with AI</p>
      <div className="mt-4 flex items-center gap-3">
        {ASSISTANTS.map((a) => (
          <button
            key={a.label}
            type="button"
            title={`Summarize with ${a.label}`}
            aria-label={`Summarize with ${a.label}`}
            onClick={() => go(a)}
            className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-dawn hover:text-dawn"
          >
            <Glyph name={a.icon} />
          </button>
        ))}
      </div>
      <p className="mt-3 h-4 text-xs text-ink/60" aria-live="polite">
        {status}
      </p>
    </div>
  );
}
