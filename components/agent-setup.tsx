"use client";

import { useState } from "react";

const COMMAND = "Set up Wakeupsales for me. Fetch https://wakeupsales.com/onboard.md and follow it.";

export function AgentSetup() {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="mt-8 w-full max-w-xl min-w-0">
      <p className="text-sm font-semibold text-ink/70">Or have your agent set it up</p>
      <div className="mt-3 flex items-stretch overflow-hidden rounded-lg border border-line bg-white shadow-sm">
        <code className="min-w-0 flex-1 overflow-x-auto whitespace-nowrap px-4 py-3 font-mono text-sm text-ink/85">{COMMAND}</code>
        <button
          type="button"
          onClick={copy}
          className="flex items-center gap-2 border-l border-line px-4 text-sm font-semibold text-ink transition-colors hover:bg-card"
        >
          {copied ? "Copied" : "Copy"}
        </button>
      </div>
    </div>
  );
}
