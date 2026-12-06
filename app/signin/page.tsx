import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to your Wakeupsales account with an email link. No password needed, and your pipeline and contacts stay in your own CRM account.",
  robots: { index: false, follow: false },
};

// Static export has no server redirects, so this page forwards to the app's sign-in page.
export default function SignInForward() {
  const target = `${site.appUrl}/signin`;
  return (
    <div className="mx-auto max-w-xl px-5 py-32 text-center">
      <meta httpEquiv="refresh" content={`0; url=${target}`} />
      <script
        dangerouslySetInnerHTML={{ __html: `window.location.replace(${JSON.stringify(target)});` }}
      />
      <h1 className="font-display text-3xl font-extrabold">Opening sign in</h1>
      <p className="mt-4 text-ink/70">
        If nothing happens, <a className="font-semibold text-dawn underline" href={target}>continue to sign in</a>.
      </p>
    </div>
  );
}
