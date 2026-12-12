import type { Metadata } from "next";
import { PageHero } from "@/components/sections/ui";
import { ProcessSteps } from "@/components/sections/process-steps";
import { WhyUs } from "@/components/sections/why-us";
import { Cta } from "@/components/sections/cta";
import { SectionBg } from "@/components/section-bg";

export const metadata: Metadata = {
  title: "Our Process",
  description: "How Atika Soft delivers projects: discover, design, develop, launch and support.",
};

export default function ProcessPage() {
  return (
    <>
      <PageHero
        eyebrow="How we work"
        title="A clear, simple process"
        text="Four steps from idea to launch — with full visibility, regular demos and support after go-live."
      />
      <section className="bg-colorful-alt relative isolate overflow-hidden py-24">
        <SectionBg variant={["blobs", "grid", "tech"]} strength={1.5} />
        <div className="mx-auto max-w-5xl px-4 sm:px-6">
          <ProcessSteps detailed />
        </div>
      </section>
      <WhyUs />
      <Cta />
    </>
  );
}
