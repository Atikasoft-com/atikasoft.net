import { Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { accentAt, steps } from "@/lib/content";
import { card, CardGlow } from "./ui";

export function ProcessSteps({ detailed = false }: { detailed?: boolean }) {
  if (detailed) {
    return (
      <ol className="grid gap-6 md:grid-cols-2">
        {steps.map((s, i) => {
          const a = accentAt(i);
          return (
            <Reveal as="li" key={s.n} delay={(i % 2) * 100}>
              <div className={`${card} ${a.hoverBorder} p-6 sm:p-8`}>
                <CardGlow color={["--brand-red", "--brand-purple", "--brand-green"][i % 3]} />
                <div className="flex items-center gap-4">
                  <span className={`card-icon flex h-12 w-12 items-center justify-center rounded-2xl font-mono text-sm font-semibold ${a.bg} ${a.text} transition-transform duration-300 group-hover:scale-110`}>
                    {s.n}
                  </span>
                  <h3 className="text-xl font-semibold tracking-tight">{s.title}</h3>
                </div>
                <p className="mt-4 leading-7 text-muted">{s.text}</p>
                <ul className="mt-5 space-y-2">
                  {s.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2 text-sm">
                      <Check className={`h-4 w-4 shrink-0 ${a.text}`} strokeWidth={2.5} />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          );
        })}
      </ol>
    );
  }

  return (
    <ol className="grid gap-10 md:grid-cols-4 md:gap-6">
      {steps.map((s, i) => (
        <Reveal as="li" key={s.n} delay={i * 120} className="group">
          <div className="flex items-center gap-3">
            <span className={`h-2.5 w-2.5 rounded-full ${accentAt(i).dot} transition-transform duration-300 group-hover:scale-150`} />
            <span className="font-mono text-sm text-muted">{s.n}</span>
            <span className="hidden h-px flex-1 bg-line md:block" />
          </div>
          <h3 className="mt-4 text-lg font-semibold">{s.title}</h3>
          <p className="mt-2 text-sm leading-6 text-muted">{s.text}</p>
        </Reveal>
      ))}
    </ol>
  );
}
