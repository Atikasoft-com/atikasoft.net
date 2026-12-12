import type { Metadata } from "next";
import { PageHero } from "@/components/sections/ui";
import { SoftwareGrid } from "@/components/sections/software-grid";
import { Cta } from "@/components/sections/cta";
import { SectionBg } from "@/components/section-bg";

export const metadata: Metadata = {
  title: "Software",
  description:
    "Ready-made business software: inventory, e-commerce, ERP, hospital, pharmacy, POS, hotel and courier management.",
};

export default function SoftwarePage() {
  return (
    <>
      <PageHero
        eyebrow="Our software"
        title="Ready-made software for your business"
        text="Proven solutions you can start using quickly — and customize to fit exactly how your business works."
      />
      <section className="bg-colorful-alt relative isolate overflow-hidden py-24">
        <SectionBg variant={["blobs", "grid", "tech"]} strength={1.5} />
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <SoftwareGrid detailed />
        </div>
      </section>
      <Cta />
    </>
  );
}
