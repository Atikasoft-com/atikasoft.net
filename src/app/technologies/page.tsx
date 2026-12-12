import type { Metadata } from "next";
import { PageHero } from "@/components/sections/ui";
import { TechGroups } from "@/components/sections/tech-grid";
import { WhyUs } from "@/components/sections/why-us";
import { Cta } from "@/components/sections/cta";
import { SectionBg } from "@/components/section-bg";

export const metadata: Metadata = {
  title: "Technologies",
  description: "We build with React, Next.js, Laravel, Inertia.js, Alpine.js, Tailwind CSS, MySQL and Flutter.",
};

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Technologies we use"
        title="Modern, proven tools"
        text="We choose reliable technologies that keep your product fast, secure and easy to maintain for years."
      />
      <section className="py-24 relative isolate overflow-hidden">
        <SectionBg variant="squares" />
        <div className="mx-auto max-w-6xl px-6">
          <TechGroups />
        </div>
      </section>
      <WhyUs />
      <Cta />
    </>
  );
}
