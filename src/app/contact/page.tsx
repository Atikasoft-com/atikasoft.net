import type { Metadata } from "next";
import { Mail, MapPin, MessageCircle, Phone, type LucideIcon } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { PageHero, card, CardGlow } from "@/components/sections/ui";
import { SocialIcons } from "@/components/social-icons";
import { accentAt } from "@/lib/content";
import { site, socialLinks } from "@/lib/site";
import { SectionBg } from "@/components/section-bg";

export const metadata: Metadata = {
  title: "Contact",
  description: `Contact Atika Soft — call ${site.phone} or email ${site.email}. ${site.address}.`,
};

const methods: { label: string; value: string; href?: string; icon: LucideIcon; external?: boolean }[] = [
  { label: "Call us", value: site.phoneDisplay, href: `tel:${site.phoneIntl}`, icon: Phone },
  { label: "WhatsApp", value: site.phoneDisplay, href: socialLinks.whatsapp, icon: MessageCircle, external: true },
  { label: "Email", value: site.email, href: `mailto:${site.email}`, icon: Mail },
  { label: "Address", value: site.address, icon: MapPin },
];

const mapSrc = `https://www.google.com/maps?q=${encodeURIComponent(`${site.address}, Bangladesh`)}&output=embed`;

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's build something great"
        text="Tell us about your web application, mobile app or the software you need. We'll reply with a clear plan and estimate."
      />
      <section className="bg-colorful relative isolate overflow-hidden py-24">
        <SectionBg variant={["blobs", "squares", "tech"]} strength={1.5} />
        <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_1.2fr]">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-1">
            {methods.map((m, i) => {
              const a = accentAt(i);
              const Icon = m.icon;
              const body = (
                <>
                  <CardGlow color={["--brand-red", "--brand-purple", "--brand-green"][i % 3]} />
                  <div className={`card-icon flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${a.bg} ${a.text} transition-transform duration-300 group-hover:scale-110`}>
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
                      className={`${card} ${a.hoverBorder} flex items-center gap-4 p-5`}
                    >
                      {body}
                    </a>
                  ) : (
                    <div className={`${card} ${a.hoverBorder} flex items-center gap-4 p-5`}>{body}</div>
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
            <div className="h-full min-h-[380px] overflow-hidden rounded-3xl border border-line bg-surface">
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
    </>
  );
}
