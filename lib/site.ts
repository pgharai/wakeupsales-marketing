// Site-wide settings. Production values are the defaults. Local development uses
// .env.development.local to point the app links at the app's dev server.
// Override with NEXT_PUBLIC_SITE_URL or NEXT_PUBLIC_APP_URL at build time if needed.

export const site = {
  name: "Wakeupsales",
  tagline: "The CRM for solo operators",
  description:
    "Wakeupsales is a lightweight CRM for solopreneurs. Every lead is a deal, every deal shows its next step, and an AI assistant can read and update your pipeline.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://wakeupsales.com",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "https://app.wakeupsales.com",
  // Marketing-site paths for sign up and sign in. They forward to the app's /signup and /signin.
  signupPath: "/signup/",
  signinPath: "/signin/",
  // Date the competitor prices were last checked. Update when you re-check the vendor pages.
  pricesCheckedOn: "2026-12-06",
} as const;
