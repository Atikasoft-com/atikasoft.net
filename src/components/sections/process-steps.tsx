import { Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { accentAt, steps } from "@/lib/content";
import { card } from "./ui";

export function ProcessSteps({ detailed = false }: { detailed?: boolean }) {
  if (detailed) {
    return (
      <ol className="grid gap-6 md:grid-cols-2">
        {steps.map((s, i) => {
          const a = accentAt(i);
          return (
            <Reveal as="li" key={s.n} delay={(i % 2) * 100}>
              <div className={`${card} p-6 sm:p-8`}>
                <div className="flex items-center gap-4">
                  <span className={`card-icon flex h-12 w-12 items-center justify-center rounded-2xl font-mono text-sm font-semibold ${a.bg} ${a.text}`}>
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
    <ol className="grid md:grid-cols-4">
      {steps.map((s, i) => {
        const a = accentAt(i);
        const last = i === steps.length - 1;
        return (
          <Reveal as="li" key={s.n} delay={i * 100} className="relative flex gap-5 pb-8 last:pb-0 md:block md:pr-6 md:pb-0">
            {/* Connector to the next step: draws downwards on phones, across on desktop */}
            {!last && <span className={`step-line ${a.dot}`} style={{ transitionDelay: `${250 + i * 150}ms` }} aria-hidden />}
            <span className={`relative flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-mono text-sm font-semibold text-white ${a.dot}`}>
              {s.n}
            </span>
            <div>
              <h3 className="text-lg font-semibold md:mt-5">{s.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">{s.text}</p>
            </div>
          </Reveal>
        );
      })}
    </ol>
  );
}
