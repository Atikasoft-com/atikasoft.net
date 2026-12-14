import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { HeroSlider } from "@/components/hero-slider";
import { SectionHeading, ViewAll } from "@/components/sections/ui";
import { ServicesGrid } from "@/components/sections/services-grid";
import { SoftwareGrid } from "@/components/sections/software-grid";
import { TechGrid } from "@/components/sections/tech-grid";
import { ProcessSteps } from "@/components/sections/process-steps";
import { WhyUs } from "@/components/sections/why-us";
import { Cta } from "@/components/sections/cta";
import { ClientsMarquee } from "@/components/sections/clients";
import { Reveal } from "@/components/reveal";
import { SectionBg } from "@/components/section-bg";
import { PageFlow } from "@/components/page-flow";

export const metadata: Metadata = seo.home;

export default function Home() {
  return (
    <>
      {/* Hero */}
      <HeroSlider>
        <div className="animate-fade-up mt-7 flex flex-wrap gap-3 [animation-delay:550ms]">
          <Link
            href="/contact"
            className="btn-primary group/cta inline-flex h-12 items-center justify-center gap-2 rounded-lg px-5 font-medium"
          >
            Start your project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/cta:translate-x-1" />
          </Link>
          <Link
            href="/software"
            className="inline-flex h-12 items-center justify-center rounded-lg border border-white/45 px-5 font-medium text-white transition-colors duration-300 hover:bg-white hover:text-foreground active:scale-[0.97]"
          >
            View our software
          </Link>
        </div>
      </HeroSlider>

      {/* Everything below the hero shares one light purple, animated background */}
      <PageFlow>
        {/* Services preview */}
        <section className="section-white py-10 md:py-14">
          <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Our services"
              title="Everything you need to build and grow"
              text="From the first idea to launch and beyond — one team for design, development and support."
            />
            <div className="mt-7 md:mt-9">
              <ServicesGrid limit={6} />
            </div>
            <ViewAll href="/services">View all services</ViewAll>
          </div>
        </section>

        {/* Clients */}
        <section className="section-white border-t border-line py-7 md:py-8">
          <Reveal>
            <h2 className="px-4 text-center text-xl font-semibold md:text-2xl">
              Trusted by businesses & organizations across Bangladesh and internationally
            </h2>
            <div className="mx-auto mt-5 max-w-6xl 2xl:max-w-7xl">
              <ClientsMarquee />
            </div>
          </Reveal>
        </section>

        {/* Software preview */}
        <section className="section-soft border-y border-line py-10 md:py-14">
          <SectionBg variant={["circuit"]} />
          <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Our software"
              title="Ready-made software for your business"
              text="Proven solutions you can start using quickly — and customize to fit exactly how you work."
            />
            <div className="mt-7 md:mt-9">
              <SoftwareGrid limit={4} />
            </div>
            <ViewAll href="/software">View all software</ViewAll>
          </div>
        </section>

        {/* Technologies preview */}
        <section className="section-white py-10 md:py-14">
          <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="Technologies we use"
              title="Modern, proven tools"
              text="We build with reliable technologies that keep your product fast, secure and easy to maintain."
            />
            <div className="mt-7 md:mt-9">
              <TechGrid />
            </div>
            <ViewAll href="/technologies">Explore our stack</ViewAll>
          </div>
        </section>

        <WhyUs />

        {/* Process preview */}
        <section className="section-white border-t border-line pt-10 md:pt-14">
          <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
            <SectionHeading
              eyebrow="How we work"
              title="A clear, simple process"
              text="Four steps from idea to launch, with regular demos and support after go-live."
            />
            <div className="mt-7 md:mt-9">
              <ProcessSteps />
            </div>
            <ViewAll href="/process">See our process in detail</ViewAll>
          </div>
        </section>

        <Cta />
      </PageFlow>
    </>
  );
}
