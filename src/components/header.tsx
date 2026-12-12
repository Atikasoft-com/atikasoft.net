import Image from "next/image";
import { navLinks, site } from "@/lib/site";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/80 bg-white/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#top" className="flex items-center gap-2.5" aria-label={`${site.name} home`}>
          <Image
            src="/logo.png"
            alt=""
            width={36}
            height={36}
            preload
            className="h-9 w-9"
          />
          <span className="text-lg font-semibold tracking-tight">
            Atika <span className="text-brand-red">Soft</span>
          </span>
        </a>

        <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
          {navLinks.map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="group relative text-sm text-muted transition-colors hover:text-foreground"
            >
              {l.label}
              <span className="brand-gradient absolute -bottom-1.5 left-0 h-0.5 w-full origin-left scale-x-0 rounded-full transition-transform duration-300 group-hover:scale-x-100" />
            </a>
          ))}
        </nav>

        <a
          href={`tel:${site.phoneIntl}`}
          className="hidden rounded-full bg-foreground px-4 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-brand-purple hover:shadow-lg hover:shadow-brand-purple/25 md:inline-flex"
        >
          Call {site.phone}
        </a>

        <details className="mobile-nav relative md:hidden">
          <summary
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-lg border border-line"
            aria-label="Open menu"
          >
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
              <path d="M4 7h16M4 12h16M4 17h16" />
            </svg>
          </summary>
          <div className="absolute right-0 mt-2 w-56 rounded-2xl border border-line bg-white p-2 shadow-lg">
            {navLinks.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className="block rounded-lg px-3 py-2 text-sm hover:bg-surface"
              >
                {l.label}
              </a>
            ))}
            <a
              href={`tel:${site.phoneIntl}`}
              className="mt-1 block rounded-lg bg-foreground px-3 py-2 text-center text-sm font-medium text-white"
            >
              Call {site.phone}
            </a>
          </div>
        </details>
      </div>
    </header>
  );
}
