import { Check } from "lucide-react";
import { Reveal } from "@/components/reveal";
import { accentAt, services } from "@/lib/content";
import { card, CardGlow } from "./ui";

export function ServicesGrid({ limit, detailed = false }: { limit?: number; detailed?: boolean }) {
  const items = services.slice(0, limit);
  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((s, i) => {
        const a = accentAt(i);
        const Icon = s.icon;
        return (
          <Reveal key={s.title} delay={(i % 3) * 100}>
            <article className={`${card} ${a.hoverBorder} p-6 sm:p-8`}>
              <CardGlow color={["--brand-red", "--brand-purple", "--brand-green"][i % 3]} />
              <div
                className={`card-icon flex h-12 w-12 items-center justify-center rounded-2xl ${a.bg} ${a.text} transition-transform duration-300 group-hover:scale-110 group-hover:-rotate-6`}
              >
                <Icon className="h-6 w-6" strokeWidth={1.8} />
              </div>
              <h3 className="mt-6 text-xl font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-3 leading-7 text-muted">{s.text}</p>
              <ul className="mt-5 space-y-2">
                {(detailed ? s.points : s.points.slice(0, 2)).map((p) => (
                  <li key={p} className="flex items-center gap-2 text-sm">
                    <Check className={`h-4 w-4 shrink-0 ${a.text}`} strokeWidth={2.5} />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          </Reveal>
        );
      })}
    </div>
  );
}
