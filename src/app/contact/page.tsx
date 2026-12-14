import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { Building2, Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { PageHero, card } from "@/components/sections/ui";
import { SocialIcons } from "@/components/social-icons";
import { accentAt } from "@/lib/content";
import { site, socialLinks } from "@/lib/site";
import { PageFlow } from "@/components/page-flow";

export const metadata: Metadata = seo.contact;

const methods: { label: string; value: string; href?: string; icon: LucideIcon; external?: boolean }[] = [
  { label: "Call us", value: site.phoneDisplay, href: `tel:${site.phoneIntl}`, icon: Phone },
  { label: "WhatsApp", value: site.phoneDisplay, href: socialLinks.whatsapp, icon: MessageCircle, external: true },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "Head office", value: site.headOffice, icon: Building2 },
  { label: "Rangpur office", value: site.address, icon: MapPin },
];

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`${site.address}, Bangladesh`)}&output=embed`;

export default function ContactPage() {
  return (
    <PageFlow>
      <PageHero
        eyebrow="Contact"
        title="Let's build something great"
        text="Tell us about your web application, mobile app or the software you need. We'll reply with a clear plan and estimate."
      />
      <section className="section-white py-10 md:py-14">
        <div className="mx-auto grid max-w-6xl 2xl:max-w-7xl grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {methods.map((m, i) => {
              const a = accentAt(i);
              const Icon = m.icon;
              const body = (
                <>
                  <div className={`card-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${a.bg} ${a.text}`}>
                    <Icon className="h-5 w-5" strokeWidth={1.8} />
                  </div>
                  <div className="min-w-0">
                    <p className="text-sm text-muted">{m.label}</p>
                    <p className="mt-0.5 break-words font-semibold">{m.value}</p>
                  </div>
                </>
              );
              return (
                <Reveal key={m.label} delay={i * 80}>
                  {m.href ? (
                    <a
                      href={m.href}
                      {...(m.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                      className={`${card} flex items-center gap-4 p-5`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={`${card} flex items-center gap-4 p-5`}>{body}</div>
                  )}
                </Reveal>
              );
            })}
            <Reveal delay={320} className="sm:col-span-2 lg:col-span-1">
              <p className="text-sm font-medium text-muted">Follow us</p>
              <div className="mt-3">
                <SocialIcons />
              </div>
            </Reveal>
          </div>

          <Reveal delay={150}>
            <div className="h-full min-h-[380px] overflow-hidden rounded-xl border border-line bg-surface">
              <iframe
                title={`Map of ${site.address}`}
                src={mapSrc}
                className="h-full min-h-[380px] w-full border-0"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </section>
    </PageFlow>
  );
}
