import { site } from "@/lib/site";

export function PrimaryCta({ children = "Start free", href = site.signupPath, className = "" }: { children?: React.ReactNode; href?: string; className?: string }) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center justify-center gap-2 rounded-lg border border-[#B9391A] bg-linear-to-b from-[#E8572F] to-[#D23A17] px-5 py-3 text-base font-semibold tracking-[0.01em] text-white shadow-[inset_0_1px_0_#FFFFFF40,0_1px_2px_#11111133] outline-none transition-[background-image,box-shadow,translate,border-color] duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#C4401E] hover:from-[#EE6B47] hover:to-[#DC4B2A] hover:shadow-[inset_0_1px_0_#FFFFFF59,0_2px_6px_#D23A1740] active:translate-y-px active:from-[#D23A17] active:to-[#C2361A] active:shadow-[inset_0_1px_2px_#11111133] focus-visible:shadow-[0_0_0_2px_#fff,0_0_0_4px_#D23A174D] ${className}`}
    >
      {children}
      <span aria-hidden className="inline-block text-lg leading-none transition-transform duration-150 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:translate-x-0.5">↗</span>
    </a>
  );
}

export function SecondaryCta({ children, href, className = "" }: { children: React.ReactNode; href: string; className?: string }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center rounded-lg border border-line bg-white px-5 py-3 text-base font-semibold text-ink shadow-sm transition-colors hover:bg-card ${className}`}
    >
      {children}
    </a>
  );
}
