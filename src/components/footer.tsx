import Image from "next/image";
import { cacheLife } from "next/cache";
import { navLinks, site } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto flex max-w-6xl flex-col gap-8 px-6 py-12 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-2.5">
          <Image src="/logo.png" alt="" width={32} height={32} className="h-8 w-8" />
          <div>
            <p className="font-semibold tracking-tight">{site.name}</p>
            <p className="text-sm text-muted">Custom web applications & mobile apps</p>
          </div>
        </div>
        <nav className="flex flex-wrap gap-6" aria-label="Footer">
          {navLinks.map((l) => (
            <a key={l.href} href={l.href} className="text-sm text-muted hover:text-foreground">
              {l.label}
            </a>
          ))}
        </nav>
        <a href={`tel:${site.phoneIntl}`} className="text-sm font-medium hover:text-brand-purple">
          {site.phoneDisplay}
        </a>
      </div>
      <div className="brand-gradient h-1 w-full" />
      <p className="py-5 text-center text-xs text-muted">
        © <CurrentYear /> {site.name}. All rights reserved.
      </p>
    </footer>
  );
}

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
