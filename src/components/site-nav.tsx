"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks, site } from "@/lib/site";

export function SiteNav() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav className="hidden items-center gap-7 md:flex" aria-label="Main">
        {navLinks.map((l) => {
          const active = isActive(l.href);
          return (
            <Link
              key={l.href}
              href={l.href}
              aria-current={active ? "page" : undefined}
              className={`group relative text-sm transition-colors hover:text-foreground ${
                active ? "font-medium text-foreground" : "text-muted"
              }`}
            >
              {l.label}
              <span
                className={`brand-gradient absolute -bottom-1.5 left-0 h-0.5 w-full origin-left rounded-full transition-transform duration-300 group-hover:scale-x-100 ${
                  active ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          );
        })}
      </nav>

      <a
        href={`tel:${site.phoneIntl}`}
        className="btn-gradient hidden rounded-full px-4 py-2 text-sm font-medium text-white shadow-md shadow-brand-purple/20 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-purple/30 md:inline-flex"
      >
        Call {site.phone}
      </a>

      {/* key={pathname} remounts the menu so it closes after navigating */}
      <details key={pathname} className="mobile-nav relative md:hidden">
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
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`block rounded-lg px-3 py-2 text-sm hover:bg-surface ${
                isActive(l.href) ? "bg-surface font-medium text-brand-purple" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${site.phoneIntl}`}
            className="btn-gradient mt-1 block rounded-lg px-3 py-2 text-center text-sm font-medium text-white"
          >
            Call {site.phone}
          </a>
        </div>
      </details>
    </>
  );
}
