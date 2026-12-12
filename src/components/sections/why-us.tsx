import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { accentAt, reasons } from "@/lib/content";
import { card, CardGlow } from "./ui";
import { SectionBg } from "@/components/section-bg";

export function WhyUs() {
  return (
    <section className="bg-tint border-t border-line py-24 relative isolate overflow-hidden">
      <SectionBg variant={["blobs", "squares"]} strength={2} />
      <div className="mx-auto grid max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-2">
        <Reveal>
          <p className="brand-gradient-text inline-block text-sm font-semibold uppercase tracking-widest">Why Atika Soft</p>
          <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">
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
                <CardGlow color={["--brand-red", "--brand-purple", "--brand-green"][i % 3]} />
                <span className={`card-icon block h-1 w-8 rounded-full ${accentAt(i).dot} transition-all duration-300 group-hover:w-14`} />
                <h3 className="mt-5 font-semibold">{r.title}</h3>
                <p className="mt-2 text-sm leading-6 text-muted">{r.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
