"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site";

export function SiteNav() {
  const pathname = usePathname();
  const isActive = (href: string) => pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <nav className="hidden items-center gap-5 md:flex lg:gap-7" aria-label="Main">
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
                className={`bg-brand-red absolute -bottom-1.5 left-0 h-0.5 w-full origin-left rounded-full transition-transform duration-300 group-hover:scale-x-100 ${
                  active ? "scale-x-100" : "scale-x-0"
                }`}
              />
            </Link>
          );
        })}
      </nav>

      <a
        href={`tel:${site.phoneIntl}`}
        aria-label={`Call ${site.phoneDisplay}`}
        title={`Call ${site.phoneDisplay}`}
        className="btn-primary group mr-2 ml-auto flex h-11 min-w-11 items-center justify-center gap-2 rounded-lg text-sm font-semibold whitespace-nowrap sm:px-4 md:mx-0 md:px-0 lg:px-4"
      >
        <Phone className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
        {/* Number is dropped where the bar has no room: phones (it is in the topbar) and tablets */}
        <span className="hidden sm:inline md:hidden lg:inline">{site.phoneIntl}</span>
      </a>

      {/* key={pathname} remounts the menu so it closes after navigating */}
      <details key={pathname} className="mobile-nav relative md:hidden">
        <summary
          className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-lg border border-line"
          aria-label="Open menu"
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
          </svg>
        </summary>
        <div className="mobile-nav-panel absolute right-0 mt-2 w-64 rounded-xl border border-line bg-white p-2 shadow-lg">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              aria-current={isActive(l.href) ? "page" : undefined}
              className={`block rounded-lg px-3 py-3 text-sm hover:bg-surface ${
                isActive(l.href) ? "bg-surface font-medium text-brand-red" : ""
              }`}
            >
              {l.label}
            </Link>
          ))}
          <a
            href={`tel:${site.phoneIntl}`}
            className="btn-primary mt-1 block rounded-lg px-3 py-3 text-center text-sm font-medium"
          >
            Call {site.phoneIntl}
          </a>
        </div>
      </details>
    </>
  );
}
