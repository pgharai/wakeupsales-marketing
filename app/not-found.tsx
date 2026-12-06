import Link from "next/link";
import { PrimaryCta } from "@/components/cta";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-5 pb-24 pt-24 text-center">
      <p className="text-sm font-semibold text-stone-500">404</p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight">This page does not exist</h1>
      <p className="mt-4 text-lg text-stone-700">
        The link may be old, or the address may have a typo. These pages are still here:
      </p>
      <ul className="mt-8 flex flex-col gap-3 text-base">
        <li>
          <Link href="/pricing/" className="underline underline-offset-4">Pricing</Link>
        </li>
        <li>
          <Link href="/compare/" className="underline underline-offset-4">Comparisons</Link>
        </li>
      </ul>
      <div className="mt-10">
        <PrimaryCta>Start on the free plan</PrimaryCta>
      </div>
    </div>
  );
}
