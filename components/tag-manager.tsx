"use client";

import { useEffect } from "react";
import { CONSENT_EVENT, hasConsent } from "@/components/cookie-consent";

// Loads Google Tag Manager only after the visitor accepts cookies on the banner.
// Set NEXT_PUBLIC_GTM_ID (format GTM-XXXXXXX) at build time. With no ID set, nothing loads.
const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() ?? "";

function loadGtm(id: string) {
  if (document.getElementById("gtm-script")) return;
  const w = window as unknown as { dataLayer?: unknown[] };
  w.dataLayer = w.dataLayer ?? [];
  w.dataLayer.push({ "gtm.start": new Date().getTime(), event: "gtm.js" });
  const s = document.createElement("script");
  s.id = "gtm-script";
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

export function TagManager() {
  useEffect(() => {
    if (!GTM_ID) return;
    if (hasConsent()) loadGtm(GTM_ID);
    function onChange(e: Event) {
      if ((e as CustomEvent).detail === "accepted") loadGtm(GTM_ID);
    }
    window.addEventListener(CONSENT_EVENT, onChange);
    return () => window.removeEventListener(CONSENT_EVENT, onChange);
  }, []);

  return null;
}
