import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { accentAt, software } from "@/lib/content";
import { card, CardGlow } from "./ui";

export function SoftwareGrid({ limit, detailed = false }: { limit?: number; detailed?: boolean }) {
  const items = software.slice(0, limit);
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${detailed ? "lg:grid-cols-3 xl:grid-cols-4" : "lg:grid-cols-4"}`}>
      {items.map((s, i) => {
        const a = accentAt(i);
        const Icon = s.icon;
        return (
          <Reveal key={s.title} delay={(i % 4) * 80}>
            <article className={`${card} ${a.hoverBorder} flex flex-col p-6`}>
              <CardGlow color={["--brand-red", "--brand-purple", "--brand-green"][i % 3]} />
              <span
                className={`absolute inset-x-0 top-0 h-1 origin-left scale-x-0 ${a.dot} transition-transform duration-500 group-hover:scale-x-100`}
                aria-hidden
              />
              <div
                className={`card-icon flex h-11 w-11 items-center justify-center rounded-xl ${a.bg} ${a.text} transition-all duration-300 group-hover:scale-110`}
              >
                <Icon className="h-5 w-5" strokeWidth={1.8} />
              </div>
              <h3 className="mt-5 font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{s.text}</p>
              {detailed && (
                <ul className="mt-4 space-y-2">
                  {s.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm">
                      <Check className={`mt-0.5 h-4 w-4 shrink-0 ${a.text}`} strokeWidth={2.5} />
                      {f}
                    </li>
                  ))}
                </ul>
              )}
              <div className="flex-1" />
              <Link href="/contact" className={`mt-5 inline-flex items-center gap-1.5 text-sm font-medium ${a.text}`}>
                Request a demo
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
