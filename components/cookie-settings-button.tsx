"use client";

import { OPEN_SETTINGS_EVENT } from "@/components/cookie-consent";

// Footer link that reopens the cookie banner so the visitor can change their choice.
export function CookieSettingsButton() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event(OPEN_SETTINGS_EVENT))}
      className="hover:text-ink"
    >
      Cookie settings
    </button>
  );
}
