import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { reasons } from "@/lib/content";
import { card } from "./ui";
import { SectionBg } from "@/components/section-bg";

export function WhyUs() {
  return (
    <section className="section-soft border-t border-line py-10 md:py-14">
      <SectionBg variant={["orbit"]} />
      <div className="mx-auto grid max-w-6xl 2xl:max-w-7xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <p className="text-xl font-semibold text-brand-red md:text-2xl">Why Atika Soft</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">
            Professional software, without the complexity.
          </h2>
          <p className="mt-4 text-lg text-muted">
            We keep things simple for you: honest advice, clean code and products that are easy to use and easy to
            grow.
          </p>
          <Link href="/contact" className="group mt-8 inline-flex items-center gap-2 font-medium text-brand-red">
            Talk to us about your project
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </Reveal>
        <div className="grid gap-5 sm:grid-cols-2">
          {reasons.map((r, i) => (
            <Reveal key={r.title} delay={i * 100}>
              <div className={`${card} p-6`}>
                <h3 className=" font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
