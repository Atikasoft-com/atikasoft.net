import Link from "next/link";
import { ArrowRight, CodeXml, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionBg } from "@/components/section-bg";
import { site } from "@/lib/site";

export function Cta({ showContactLink = true }: { showContactLink?: boolean }) {
  return (
    <section className="bg-colorful-alt relative isolate overflow-hidden py-24">
      <SectionBg variant={["blobs", "squares", "tech"]} strength={1.5} />
      <Reveal className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="bg-deep anim-deep relative isolate overflow-hidden rounded-3xl px-5 py-12 text-center sm:px-8 sm:py-16 text-white sm:px-16">
          <SectionBg variant="squares" />
          <div className="brand-gradient absolute inset-x-0 top-0 h-1" aria-hidden />
          <div className="absolute -top-24 -left-24 h-64 w-64 rounded-full bg-brand-red/25 blur-3xl" aria-hidden />
          <div className="absolute -right-24 -bottom-24 h-64 w-64 rounded-full bg-brand-purple/30 blur-3xl" aria-hidden />
          <div className="relative">
            <CodeXml className="mx-auto h-8 w-8 text-brand-green" />
            <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">Have a project in mind?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Tell us about your web application, mobile app or the software you need. We&apos;ll get back to you with
              a clear plan and estimate.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${site.phoneIntl}`}
                className="group inline-flex items-center gap-3 rounded-full bg-white px-7 py-4 text-lg font-semibold text-foreground transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl hover:shadow-brand-purple/40"
              >
                <Phone className="h-5 w-5 text-brand-green transition-transform duration-300 group-hover:rotate-12" />
                {site.phone}
              </a>
              {showContactLink && (
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-full border border-white/20 px-7 py-4 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/50"
                >
                  Contact us
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
