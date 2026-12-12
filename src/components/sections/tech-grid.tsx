import { Reveal } from "@/components/reveal";
import { technologies, type Technology } from "@/lib/content";
import { card, CardGlow } from "./ui";

function TechIcon({ t, className }: { t: Technology; className: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="currentColor" aria-hidden>
      <path d={t.icon.path} />
    </svg>
  );
}

const brandVar = (t: Technology) => ({ "--brand": `#${t.icon.hex}` }) as React.CSSProperties;

/** Compact logo grid (home page). */
export function TechGrid() {
  return (
    <ul className="grid grid-cols-2 gap-5 sm:grid-cols-4">
      {technologies.map((t, i) => (
        <Reveal as="li" key={t.name} delay={(i % 4) * 80}>
          <div style={brandVar(t)} className={`${card} flex flex-col items-center justify-center gap-4 px-4 py-8 hover:border-[var(--brand)]/40`}>
            <CardGlow color="--brand" />
            <TechIcon
              t={t}
              className="card-icon h-10 w-10 text-foreground/40 transition-all duration-300 group-hover:scale-110 group-hover:text-[var(--brand)]"
            />
            <span className="text-sm font-medium">{t.name}</span>
          </div>
        </Reveal>
      ))}
    </ul>
  );
}

/** Grouped grid with descriptions (technologies page). */
export function TechGroups() {
  const groups = ["Frontend", "Backend", "Mobile"] as const;
  return (
    <div className="space-y-16">
      {groups.map((g) => (
        <div key={g}>
          <Reveal>
            <h2 className="text-sm font-semibold uppercase tracking-widest text-muted">{g}</h2>
          </Reveal>
          <ul className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {technologies
              .filter((t) => t.group === g)
              .map((t, i) => (
                <Reveal as="li" key={t.name} delay={(i % 3) * 80}>
                  <div style={brandVar(t)} className={`${card} flex items-start gap-5 p-6 hover:border-[var(--brand)]/40`}>
                    <CardGlow color="--brand" />
                    <div className="card-icon flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-surface transition-colors duration-300 group-hover:bg-[var(--brand)]/10">
                      <TechIcon t={t} className="h-7 w-7 text-[var(--brand)] transition-transform duration-300 group-hover:scale-110" />
                    </div>
                    <div>
                      <h3 className="font-semibold">{t.name}</h3>
                      <p className="mt-1.5 text-sm leading-6 text-muted">{t.text}</p>
                    </div>
                  </div>
                </Reveal>
              ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
