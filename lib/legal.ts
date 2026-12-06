// Company details shown on the privacy, terms and cookie pages.
// Fill every null value before the site goes live. While any value is null, the legal pages show a
// draft notice and the cookie banner still works.
export const legal = {
  legalName: "Andolasoft Inc" as string | null, // the company that operates Wakeupsales, as registered
  registeredAddress: "2059 Camden Ave, San Jose, CA 95124, United States" as string | null, // postal address for legal notices
  privacyEmail: "support@wakeupsales.com" as string | null, // where data and privacy requests go
  hostingProvider: null as string | null, // who hosts the app database, e.g. the cloud provider and region
  governingLaw: null as string | null, // the country or state whose law applies to the terms
  lastUpdated: "2026-12-06",
} as const;

export const legalMissing = Object.entries(legal)
  .filter(([key, value]) => value === null && key !== "lastUpdated")
  .map(([key]) => key);

export const legalReady = legalMissing.length === 0;
