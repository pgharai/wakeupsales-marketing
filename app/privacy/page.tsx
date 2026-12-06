import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";
import { PRIVACY } from "@/content/legal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy policy",
  description: "How Wakeupsales collects, uses and stores personal data, including AI features, connected Google and Calendly accounts, and your rights.",
  alternates: { canonical: `${site.url}/privacy/` },
};

export default function PrivacyPage() {
  return <LegalPage doc={PRIVACY} />;
}
