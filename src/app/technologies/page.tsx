import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/sections/ui";
import { TechGroups } from "@/components/sections/tech-grid";
import { WhyUs } from "@/components/sections/why-us";
import { Cta } from "@/components/sections/cta";
import { PageFlow } from "@/components/page-flow";

export const metadata: Metadata = seo.technologies;

export default function TechnologiesPage() {
  return (
    <PageFlow>
      <PageHero
        eyebrow="Technologies we use"
        title="Modern, proven tools"
        text="We choose reliable technologies that keep your product fast, secure and easy to maintain for years."
      />
      <section className="section-white py-10 md:py-14">
        <div className="mx-auto max-w-6xl 2xl:max-w-7xl px-4 sm:px-6">
          <TechGroups />
        </div>
      </section>
      <WhyUs />
      <Cta />
    </PageFlow>
  );
}
