import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { TERMS } from "@/content/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of service",
  description: "The terms for using Wakeupsales, including accounts, plans, your data, AI features, acceptable use and how either side can end the agreement.",
  alternates: { canonical: `${site.url}/terms/` },
};

export default function TermsPage() {
  return <LegalPage doc={TERMS} />;
}
