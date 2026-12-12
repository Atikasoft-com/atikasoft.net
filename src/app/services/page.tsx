import type { Metadata } from "next";
import { PageHero, SectionHeading, ViewAll } from "@/components/sections/ui";
import { ServicesGrid } from "@/components/sections/services-grid";
import { ProcessSteps } from "@/components/sections/process-steps";
import { Cta } from "@/components/sections/cta";
import { SectionBg } from "@/components/section-bg";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Custom web application development, mobile apps, UI/UX design, API integrations, cloud deployment and ongoing support.",
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Our services"
        title="Everything you need to build and grow"
        text="From the first idea to launch and beyond — one team for design, development, deployment and support."
      />
      <section className="bg-colorful relative isolate overflow-hidden py-24">
        <SectionBg variant={["blobs", "squares", "tech"]} strength={1.5} />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <ServicesGrid detailed />
        </div>
      </section>
      <section className="bg-tint border-t border-line py-24 relative isolate overflow-hidden">
        <SectionBg variant="blobs" />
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
