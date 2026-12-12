import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionBg } from "@/components/section-bg";

export const card =
  "card-fx group h-full rounded-2xl border hover:-translate-y-1.5";

/** Drifting glow inside a card; `color` is a CSS var name like "--brand-red". */
export function CardGlow({ color }: { color?: string }) {
  return <span className="card-glow" style={color ? ({ "--glow": `var(${color})` } as React.CSSProperties) : undefined} aria-hidden />;
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto max-w-2xl text-center">
      <p className="brand-gradient-text inline-block text-sm font-semibold uppercase tracking-widest">{eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
      {text && <p className="mt-4 text-lg text-muted">{text}</p>}
    </Reveal>
  );
}

export function ViewAll({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Reveal className="mt-12 text-center">
      <Link
        href={href}
        className="group inline-flex h-11 items-center gap-2 rounded-full border border-line bg-white px-6 text-sm font-medium transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-purple/40 hover:text-brand-purple"
      >
        {children}
        <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </Reveal>
  );
}

/** Banner at the top of each inner page. */
export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <section className="bg-tint relative isolate overflow-hidden border-b border-line">
      <SectionBg variant="all" strength={1.3} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 pt-20 pb-16 text-center md:pt-28 md:pb-20">
        <p className="animate-fade-up brand-gradient-text inline-block text-sm font-semibold uppercase tracking-widest">{eyebrow}</p>
        <h1 className="animate-fade-up mt-4 text-4xl font-semibold tracking-tight [animation-delay:100ms] sm:text-5xl">
          {title}
        </h1>
        <p className="animate-fade-up mx-auto mt-5 max-w-2xl text-lg leading-8 text-muted [animation-delay:200ms]">{text}</p>
      </div>
    </section>
  );
}
