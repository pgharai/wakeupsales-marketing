import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { COOKIES } from "@/content/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Cookie policy",
  description: "How Wakeupsales uses cookies and local storage on the marketing site and in the app, and how to change your choice at any time.",
  alternates: { canonical: `${site.url}/cookies/` },
};

export default function CookiesPage() {
  return <LegalPage doc={COOKIES} />;
}
