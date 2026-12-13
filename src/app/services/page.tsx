import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { PageHero, SectionHeading, ViewAll } from "@/components/sections/ui";
import { ServicesGrid } from "@/components/sections/services-grid";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = seo.services;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Everything you need to build and grow"
        text="From the first idea to launch and beyond — one team for design, development, deployment and support."
      />
      <section className="section-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ServicesGrid detailed />
        </div>
      </section>
      <section className="section-soft border-t border-line py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SectionHeading eyebrow="How we work" title="A clear, simple process" />
          <div className="mt-14">
            <ProcessSteps />
          </div>
          <ViewAll href="/process">See our process in detail</ViewAll>
        </div>
      </section>
      <Cta />
    </>
  );
}
