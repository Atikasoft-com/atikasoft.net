import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { PageHero, SectionHeading, ViewAll } from "@/components/sections/ui";
import { ServicesGrid } from "@/components/sections/services-grid";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Cta } from "@/components/sections/cta";
import { PageFlow } from "@/components/page-flow";

export const metadata: Metadata = seo.services;

export default function ServicesPage() {
  return (
    <PageFlow>
      <PageHero
        eyebrow="Our services"
        title="Everything you need to build and grow"
        text="From the first idea to launch and beyond — one team for design, development, deployment and support."
      />
      <section className="section-white py-10 md:py-14">
        <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
          <ServicesGrid detailed />
        </div>
      </section>
      <section className="section-soft border-t border-line py-10 md:py-14">
        <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
          <SectionHeading eyebrow="How we work" title="A clear, simple process" />
          <div className="mt-7 md:mt-9">
            <ProcessSteps />
          </div>
          <ViewAll href="/process">See our process in detail</ViewAll>
        </div>
      </section>
      <Cta />
    </PageFlow>
  );
}
