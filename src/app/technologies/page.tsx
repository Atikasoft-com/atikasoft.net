import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/sections/ui";
import { TechGroups } from "@/components/sections/tech-grid";
import { WhyUs } from "@/components/sections/why-us";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = seo.technologies;

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Technologies we use"
        title="Modern, proven tools"
        text="We choose reliable technologies that keep your product fast, secure and easy to maintain for years."
      />
      <section className="section-white py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <TechGroups />
        </div>
      </section>
      <WhyUs />
      <Cta />
    </>
  );
}
