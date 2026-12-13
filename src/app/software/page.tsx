import type { Metadata } from "next";
import { seo } from "@/lib/seo";
import { PageHero } from "@/components/sections/ui";
import { SoftwareGrid } from "@/components/sections/software-grid";
import { Cta } from "@/components/sections/cta";

export const metadata: Metadata = seo.software;

export default function SoftwarePage() {
  return (
    <>
      <PageHero
        eyebrow="Our software"
        title="Ready-made software for your business"
        text="Proven solutions you can start using quickly — and customize to fit exactly how your business works."
      />
      <section className="section-white py-10 md:py-14">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SoftwareGrid detailed />
        </div>
      </section>
      <Cta />
    </>
  );
}
