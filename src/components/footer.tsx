import Image from "next/image";
import Link from "next/link";
import { cacheLife } from "next/cache";
import { Building2, Mail, MapPin, Phone, type LucideIcon } from "lucide-react";
import { services } from "@/lib/content";
import { navLinks, site } from "@/lib/site";
import { SectionBg } from "@/components/section-bg";
import { SocialIcons } from "@/components/social-icons";

const heading = "font-semibold";
// Taller rows on phones so each link is easy to tap
const link = "inline-block py-2 text-sm text-white/70 transition-colors duration-300 hover:text-white md:py-1.5";

const contacts = [
  { label: "Call us", value: site.phoneDisplay, href: `tel:${site.phoneIntl}`, icon: Phone },
  { label: "Email us", value: site.email, href: `mailto:${site.email}`, icon: Mail },
];

const offices = [
  { label: "Head office", value: site.headOffice, icon: Building2 },
  { label: "Rangpur office", value: site.address, icon: MapPin },
];

function IconBadge({ icon: Icon }: { icon: LucideIcon }) {
  return (
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/10 text-violet-200">
      <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.8} aria-hidden />
    </span>
  );
}

export function Footer() {
  return (
    <footer className="bg-deep relative isolate overflow-hidden text-white">
      <SectionBg variant="glow" />
      <div className="brand-gradient h-0.5 w-full" aria-hidden />

      <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-2 gap-x-6 gap-y-9 py-10 md:py-14 lg:grid-cols-[1.5fr_0.7fr_1.1fr_1.3fr] lg:gap-x-10">
          <div className="col-span-2 sm:col-span-1">
            <Link href="/" className="group inline-flex items-center gap-3">
              <Image
                src="/images/logo-mark.png"
                alt=""
                width={600}
                height={473}
                className="h-14 w-auto transition-transform duration-300 ease-out group-hover:scale-105"
              />
              <span className="text-2xl font-semibold tracking-tight">
                Atika <span className="text-[#ff5263]">Soft</span>
              </span>
            </Link>
            <p className="mt-4 max-w-xs text-sm leading-6 text-white/70">
              Custom web applications, mobile apps and ready-to-use business software.
            </p>
            <div className="mt-5">
              <SocialIcons variant="dark" />
            </div>
          </div>

          {/* On tablets this sits beside the logo; on phones it follows the links */}
          <div className="order-last col-span-2 sm:order-none sm:col-span-1 lg:order-last">
            <p className={heading}>Get in touch</p>
            <ul className="mt-3 grid gap-3">
              {contacts.map((c) => (
                <li key={c.label}>
                  <a href={c.href} className="group flex items-center gap-3">
                    <IconBadge icon={c.icon} />
                    <span className="min-w-0 text-sm">
                      <span className="block text-white/60">{c.label}</span>
                      <span className="block font-medium break-words text-white/90 transition-colors group-hover:text-white">
                        {c.value}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <p className={heading}>Company</p>
            <ul className="mt-2">
              {navLinks.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Services">
            <p className={heading}>What we do</p>
            <ul className="mt-2">
              {services.map((s) => (
                <li key={s.title}>
                  <Link href="/services" className={link}>
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="grid gap-6 border-t border-white/10 py-7 md:grid-cols-2 md:gap-10">
          {offices.map((o) => (
            <div key={o.label} className="flex items-start gap-3">
              <IconBadge icon={o.icon} />
              <address className="text-sm leading-6 text-white/70 not-italic">
                <span className="block font-semibold text-white">{o.label}</span>
                {o.value}
              </address>
            </div>
          ))}
        </div>
      </div>

      {/* Phones: the right padding keeps the text clear of the fixed WhatsApp button */}
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl 2xl:max-w-7xl py-6 pr-20 pl-4 text-xs text-white/60 sm:px-24 sm:text-center">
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
