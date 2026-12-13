import { Fragment } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { SectionBg } from "@/components/section-bg";

export const card =
  "card-fx group h-full rounded-xl border border-line";

/** Text whose words rise into place one after another on page load. */
export function RisingWords({ text }: { text: string }) {
  return text.split(" ").map((word, i) => (
    <Fragment key={i}>
      {i > 0 && " "}
      <span className="rising-word">
        <span style={{ animationDelay: `${80 + i * 55}ms` }}>{word}</span>
      </span>
    </Fragment>
  ));
}

export function SectionHeading({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return (
    <Reveal className="mx-auto max-w-3xl text-center">
      <p className="text-xl font-semibold text-brand-red md:text-2xl">{eyebrow}</p>
      <h2 className="mt-2 text-3xl font-semibold tracking-tight sm:text-4xl md:text-[2.75rem] md:leading-[1.15]">{title}</h2>
      {text && <p className="mt-3 text-lg text-balance text-muted md:text-xl">{text}</p>}
    </Reveal>
  );
}

export function ViewAll({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <Reveal className="mt-8 text-center">
      <Link
        href={href}
        className="group inline-flex h-11 items-center gap-2 rounded-lg border border-line bg-white px-6 text-sm font-medium transition-all duration-300 hover:border-foreground/40 active:scale-[0.97]"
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
    <section className="section-soft border-b border-line">
      <SectionBg variant={["grid", "glow", "circuit"]} />
      <div className="mx-auto max-w-3xl px-4 sm:px-6 py-10 text-center md:py-14">
        <p className="animate-fade-up text-xl font-semibold text-brand-red md:text-2xl">{eyebrow}</p>
        <h1 className="mt-3 text-4xl font-semibold tracking-tight sm:text-5xl">
          <RisingWords text={title} />
        </h1>
        <p className="animate-fade-up mx-auto mt-4 max-w-2xl text-lg leading-8 text-muted [animation-delay:350ms]">{text}</p>
      </div>
    </section>
  );
}
