import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { SocialIcons } from "@/components/social-icons";
import { SectionBg } from "@/components/section-bg";

export function Footer() {
  return (
    <footer className="bg-deep anim-deep relative isolate overflow-hidden text-white">
      <SectionBg variant="squares" />
      <div className="brand-gradient h-1 w-full" aria-hidden />
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 py-16 md:grid-cols-[1.4fr_1fr_1.2fr]">
        <div>
          <Link href="/" className="group inline-flex items-center gap-4">
            <Image
              src="/images/logo-mark.png"
              alt=""
              width={600}
              height={473}
              className="h-16 w-auto drop-shadow-[0_6px_18px_rgba(0,0,0,0.45)] transition-transform duration-300 ease-out group-hover:scale-[1.2] group-hover:-rotate-3"
            />
            <span className="text-2xl font-semibold tracking-tight">
              Atika <span className="text-brand-red">Soft</span>
            </span>
          </Link>
          <p className="mt-5 max-w-xs text-sm leading-6 text-white/70">
            Custom web applications, mobile apps and ready-to-use business software.
          </p>
          <div className="mt-6">
            <SocialIcons variant="dark" />
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-semibold">Company</p>
          <ul className="mt-4 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="text-sm text-white/70 transition-all duration-300 hover:pl-1 hover:text-white"
                >
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold">Get in touch</p>
          <ul className="mt-4 space-y-4 text-sm">
            <li>
              <a href={`tel:${site.phoneIntl}`} className="flex items-start gap-3 text-white/70 transition-colors hover:text-white">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-red/20 text-brand-red">
                  <Phone className="h-4 w-4" />
                </span>
                <span className="pt-1.5">{site.phoneDisplay}</span>
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="flex items-start gap-3 break-all text-white/70 transition-colors hover:text-white">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-purple/25 text-[#a78bfa]">
                  <Mail className="h-4 w-4" />
                </span>
                <span className="pt-1.5">{site.email}</span>
              </a>
            </li>
            <li className="flex items-start gap-3 text-white/70">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-green/20 text-[#4ade80]">
                <MapPin className="h-4 w-4" />
              </span>
              <address className="pt-1.5 not-italic">{site.address}</address>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-4 sm:px-6 py-5 text-center text-xs text-white/50">
          © <CurrentYear /> {site.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return new Date().getFullYear();
}
