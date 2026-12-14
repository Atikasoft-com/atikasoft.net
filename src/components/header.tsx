import Image from "next/image";
import Link from "next/link";
import { site } from "@/lib/site";
import { SiteNav } from "@/components/site-nav";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-white shadow-sm shadow-foreground/5">
      <div className="mx-auto flex h-14 max-w-6xl 2xl:max-w-7xl items-center justify-between px-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-3" aria-label={`${site.name} home`}>
          <Image src="/images/logo-mark.png" alt="" width={600} height={473} preload className="h-[2.875rem] w-auto transition-transform duration-300 ease-out group-hover:scale-105" />
          <span className="whitespace-nowrap text-xl font-semibold tracking-tight">
            Atika <span className="text-brand-red">Soft</span>
          </span>
        </Link>
        <SiteNav />
      </div>
      {/* Fills with scroll progress where scroll timelines are supported */}
      <div className="bg-line" aria-hidden>
        <div className="brand-gradient scroll-progress h-0.5 w-full origin-left" />
      </div>
    </header>
  );
}
