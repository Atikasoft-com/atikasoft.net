import Image from "next/image";
import { cacheLife } from "next/cache";
import { Mail, MapPin, Phone } from "lucide-react";
import { navLinks, site } from "@/lib/site";
import { SocialIcons } from "@/components/social-icons";

export function Footer() {
  return (
    <footer className="border-t border-line">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <a href="#top" className="flex items-center gap-2.5">
            <Image src="/logo.png" alt="" width={36} height={36} className="h-9 w-9" />
            <span className="text-lg font-semibold tracking-tight">
              Atika <span className="text-brand-red">Soft</span>
            </span>
          </a>
          <p className="mt-4 max-w-xs text-sm leading-6 text-muted">
            Custom web applications, mobile apps and ready-to-use business software.
          </p>
          <div className="mt-6">
            <SocialIcons />
          </div>
        </div>

        <nav aria-label="Footer">
          <p className="text-sm font-semibold">Company</p>
          <ul className="mt-4 space-y-3">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-sm text-muted transition-colors hover:text-brand-purple">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <p className="text-sm font-semibold">Get in touch</p>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={`tel:${site.phoneIntl}`} className="group flex items-start gap-3 text-muted transition-colors hover:text-brand-red">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brand-red" />
                {site.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="group flex items-start gap-3 break-all text-muted transition-colors hover:text-brand-purple">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brand-purple" />
                {site.email}
              </a>
            </li>
            <li className="flex items-start gap-3 text-muted">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-green" />
              <address className="not-italic">{site.address}</address>
            </li>
          </ul>
        </div>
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
