import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/sections/ui";
import { ProcessSteps } from "@/components/sections/process-steps";
import { WhyUs } from "@/components/sections/why-us";
import { Cta } from "@/components/sections/cta";
import { PageFlow } from "@/components/page-flow";

export const metadata: Metadata = seo.process;

export default function ProcessPage() {
  return (
    <PageFlow>
      <PageHero
        eyebrow="How we work"
        title="A clear, simple process"
        text="Four steps from idea to launch — with full visibility, regular demos and support after go-live."
      />
      <section className="section-white py-10 md:py-14">
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <ProcessSteps detailed />
        </div>
      </section>
      <WhyUs />
      <Cta />
    </PageFlow>
  );
}
