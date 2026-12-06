import { site } from "@/lib/site";

export function PrimaryCta({ children = "Start free", href = site.signupPath, className = "" }: { children?: React.ReactNode; href?: string; className?: string }) {
  return (
    <a
      href={href}
      className={`inline-flex items-center justify-center gap-2 rounded-lg bg-dawn px-5 py-3 text-base font-semibold text-white shadow-sm transition-colors hover:bg-[#b3361a] ${className}`}
    >
      {children}
      <span aria-hidden className="text-lg leading-none">↗</span>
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
