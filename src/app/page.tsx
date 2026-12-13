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
      <section className="section-soft">
        <SectionBg variant={["grid", "glow"]} />
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:min-h-[36rem] lg:grid-cols-[1fr_1.1fr] lg:gap-14">
          <div>
            <p className="animate-fade-up text-sm font-semibold text-brand-red">Software development company</p>
            <h1 className="animate-fade-up mt-4 text-4xl font-semibold leading-[1.1] tracking-tight [animation-delay:100ms] sm:text-5xl lg:text-[3.4rem]">
              We build web&nbsp;&amp;&nbsp;mobile apps that move your business forward.
            </h1>
            <p className="animate-fade-up mt-5 max-w-xl text-lg leading-8 text-muted [animation-delay:200ms]">
              Custom web applications, mobile apps and ready-to-use business software — reliable, scalable and made for
              the way you work.
            </p>
            <div className="animate-fade-up mt-8 flex flex-col gap-3 [animation-delay:300ms] sm:flex-row">
              <Link
                href="/contact"
                className="btn-primary group inline-flex h-12 items-center justify-center gap-2 rounded-lg px-6 font-medium"
              >
                Start your project
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
              <Link
                href="/software"
                className="inline-flex h-12 items-center justify-center rounded-lg border border-line bg-white px-6 font-medium transition-all duration-300 hover:border-foreground/40 active:scale-[0.97]"
              >
                View our software
              </Link>
            </div>
          </div>
          <div className="animate-fade-up min-w-0 [animation-delay:200ms]">
            <HeroSlider />
          </div>
        </div>
      </section>

      {/* Clients */}
      <section className="section-white border-y border-line py-10 md:py-12">
        <Reveal>
          <h2 className="px-4 text-center text-base font-medium text-muted">
            Trusted by businesses & organizations across Bangladesh
          </h2>
          <div className="mx-auto mt-5 max-w-6xl">
            <ClientsMarquee />
          </div>
        </Reveal>
      </section>

      {/* Services preview */}
      <section className="section-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our services"
            title="Everything you need to build and grow"
            text="From the first idea to launch and beyond — one team for design, development and support."
          />
          <div className="mt-10 md:mt-14">
            <ServicesGrid limit={3} />
          </div>
          <ViewAll href="/services">View all services</ViewAll>
        </div>
      </section>

      {/* Software preview */}
      <section className="section-soft border-y border-line py-16 md:py-24">
        <SectionBg variant={["circuit"]} />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Our software"
            title="Ready-made software for your business"
            text="Proven solutions you can start using quickly — and customize to fit exactly how you work."
          />
          <div className="mt-10 md:mt-14">
            <SoftwareGrid limit={4} />
          </div>
          <ViewAll href="/software">View all software</ViewAll>
        </div>
      </section>

      {/* Technologies preview */}
      <section className="section-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading
            eyebrow="Technologies we use"
            title="Modern, proven tools"
            text="We build with reliable technologies that keep your product fast, secure and easy to maintain."
          />
          <div className="mt-10 md:mt-14">
            <TechGrid />
          </div>
          <ViewAll href="/technologies">Explore our stack</ViewAll>
        </div>
      </section>

      <WhyUs />

      <Cta />
    </>
  );
}
