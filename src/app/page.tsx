import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSlider } from "@/components/hero-slider";
import { SectionHeading, ViewAll } from "@/components/sections/ui";
import { ServicesGrid } from "@/components/sections/services-grid";
import { SoftwareGrid } from "@/components/sections/software-grid";
import { TechGrid } from "@/components/sections/tech-grid";
import { WhyUs } from "@/components/sections/why-us";
import { Cta } from "@/components/sections/cta";
import { ClientsMarquee } from "@/components/sections/clients";
import { Reveal } from "@/components/reveal";
import { SectionBg } from "@/components/section-bg";

export const metadata: Metadata = seo.home;

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="bg-tint relative overflow-hidden isolate">
        <SectionBg variant={["blobs", "squares"]} strength={2} />
        <HeroSlider />
        <div className="mx-auto max-w-6xl px-4 sm:px-6 pb-16 md:pb-20">
          <div className="mt-10 grid items-end gap-6 md:mt-14 md:grid-cols-[1.25fr_1fr] md:gap-12">
            <div>
              <span className="animate-fade-up inline-flex [animation-delay:150ms] items-center gap-2 rounded-full border border-line bg-white px-3 py-1 text-xs font-medium text-muted">
                <span className="relative flex h-1.5 w-1.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-green opacity-60" />
                  <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-brand-green" />
                </span>
                Software development company
              </span>
              <h1 className="animate-fade-up mt-4 text-3xl font-semibold leading-[1.15] tracking-tight [animation-delay:250ms] sm:text-4xl lg:text-5xl">
                We build <span className="brand-gradient-text">web & mobile apps</span> that move your business forward.
              </h1>
            </div>
            <div className="animate-fade-up [animation-delay:350ms]">
              <p className="leading-7 text-muted">
                Custom web applications, mobile apps and ready-to-use business software — reliable, scalable and
                made for the way you work.
              </p>
              <div className="mt-5 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex h-11 items-center justify-center gap-2 btn-gradient rounded-full px-4 text-sm sm:px-5 font-medium text-white shadow-lg shadow-brand-purple/25 hover:-translate-y-0.5 hover:shadow-xl hover:shadow-brand-purple/30"
                >
                  Start your project
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/software"
                  className="inline-flex h-11 items-center justify-center rounded-full border border-line bg-white px-4 text-sm sm:px-5 font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-purple/40 hover:text-brand-purple"
                >
                  View our software
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services preview */}
      <section className="bg-tint border-t border-line py-24 relative isolate overflow-hidden">
        <SectionBg variant={["blobs", "squares"]} strength={2} />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our services"
            title="Everything you need to build and grow"
            text="From the first idea to launch and beyond — one team for design, development and support."
          />
          <div className="mt-14">
            <ServicesGrid limit={3} />
          </div>
          <ViewAll href="/services">View all services</ViewAll>
        </div>
      </section>

      {/* Software preview */}
      <section className="bg-colorful relative isolate overflow-hidden py-24">
        <SectionBg variant={["blobs", "grid", "tech"]} strength={2} />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our software"
            title="Ready-made software for your business"
            text="Proven solutions you can start using quickly — and customize to fit exactly how you work."
          />
          <div className="mt-14">
            <SoftwareGrid limit={4} />
          </div>
          <ViewAll href="/software">View all software</ViewAll>
        </div>
      </section>

      {/* Technologies preview */}
      <section className="bg-tint border-t border-line py-24 relative isolate overflow-hidden">
        <SectionBg variant={["blobs", "squares", "tech"]} strength={2} />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Technologies we use"
            title="Modern, proven tools"
            text="We build with reliable technologies that keep your product fast, secure and easy to maintain."
          />
          <div className="mt-14">
            <TechGrid />
          </div>
          <ViewAll href="/technologies">Explore our stack</ViewAll>
        </div>
      </section>

      <WhyUs />

      {/* Clients */}
      <section className="bg-colorful relative isolate overflow-hidden border-t border-line py-20">
        <SectionBg variant={["blobs", "squares"]} strength={1.5} logo={false} />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our clients"
            title="Trusted by businesses & organizations"
            text="Companies and organizations across Bangladesh rely on Atika Soft for their websites and software."
          />
        </div>
        <Reveal className="mt-12">
          <ClientsMarquee />
        </Reveal>
      </section>

      <Cta />
    </>
  );
}
