"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

// Cookie banner. The choice is stored in this browser's local storage, not in a cookie.
// Declining is as easy as accepting. The marketing site sets no non-essential cookies today.
// Any future optional script should wait for hasConsent() and listen for CONSENT_EVENT.
export const CONSENT_KEY = "wus-cookie-consent";
export const CONSENT_EVENT = "wus-consent-change";
export const OPEN_SETTINGS_EVENT = "wus-open-cookie-settings";

export type Consent = "accepted" | "declined";

export function readConsent(): Consent | null {
  try {
    const v = window.localStorage.getItem(CONSENT_KEY);
    return v === "accepted" || v === "declined" ? v : null;
  } catch {
    return null;
  }
}

export function hasConsent(): boolean {
  return readConsent() === "accepted";
}

export function CookieConsent() {
  // null until mounted, so the server and browser render the same markup.
  const [choice, setChoice] = useState<Consent | null | undefined>(undefined);

  useEffect(() => {
    setChoice(readConsent());
    // The footer's Cookie settings link reopens the banner.
    function reopen() {
      setChoice(null);
    }
    window.addEventListener(OPEN_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_SETTINGS_EVENT, reopen);
  }, []);

  function save(next: Consent) {
    try {
      window.localStorage.setItem(CONSENT_KEY, next);
    } catch {
      // Storage is blocked. The banner closes for this visit only.
    }
    setChoice(next);
    window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: next }));
  }

  if (choice !== null) return null;

  return (
    <div
      role="region"
      aria-label="Cookie choice"
      className="fixed inset-x-0 bottom-0 z-50 border-t border-line bg-white px-5 py-4 shadow-[0_-8px_30px_rgba(0,0,0,0.08)]"
    >
      <div className="mx-auto flex max-w-6xl flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="max-w-2xl text-sm leading-relaxed text-ink/80">
          We use no advertising or analytics cookies on this site. Choose whether to allow any optional storage. Read our{" "}
          <Link href="/cookies/" className="font-semibold text-ink underline underline-offset-4">
            cookie policy
          </Link>
          .
        </p>
        <div className="flex shrink-0 gap-3">
          <button
            type="button"
            onClick={() => save("declined")}
            className="rounded-xl border border-line bg-white px-5 py-2.5 text-sm font-semibold text-ink hover:border-ink"
          >
            Decline
          </button>
          <button
            type="button"
            onClick={() => save("accepted")}
            className="rounded-xl bg-dusk px-5 py-2.5 text-sm font-semibold text-white hover:bg-ink/90"
          >
            Accept
          </button>
        </div>
      </div>
    </div>
  );
}
