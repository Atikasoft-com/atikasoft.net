import Link from "next/link";
import { ArrowRight, Phone } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionBg } from "@/components/section-bg";
import { site } from "@/lib/site";

export function Cta({ showContactLink = true }: { showContactLink?: boolean }) {
  return (
    <section className="section-white py-10 md:py-14">
      <Reveal className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
        <div className="bg-deep relative isolate overflow-hidden rounded-2xl px-5 py-12 text-center sm:px-8 sm:py-16 text-white sm:px-16">
          <SectionBg variant={["circuit", "glow"]} />
          <div className="brand-gradient absolute inset-x-0 top-0 h-0.5" aria-hidden />
          <div className="relative">
            <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">Have a project in mind?</h2>
            <p className="mx-auto mt-4 max-w-xl text-lg text-white/70">
              Tell us about your web application, mobile app or the software you need. We&apos;ll get back to you with
              a clear plan and estimate.
            </p>
            <div className="mt-10 flex flex-col items-center justify-center gap-3 sm:flex-row">
              <a
                href={`tel:${site.phoneIntl}`}
                className="group inline-flex items-center gap-3 btn-primary rounded-lg px-6 py-3.5 text-lg font-semibold"
              >
                <Phone className="h-5 w-5 transition-transform duration-300 group-hover:rotate-12" />
                {site.phoneIntl}
              </a>
              {showContactLink && (
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-lg border border-white/25 px-6 py-4 font-medium text-white transition-colors hover:border-white/60"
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
