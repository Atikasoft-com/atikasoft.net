/**
 * Quiet decorative section backgrounds (pure CSS/SVG).
 * Place inside a section that has `relative isolate overflow-hidden`.
 */
type Variant = "glow" | "grid" | "circuit" | "orbit";

const paths = ["M0 40 H120 L160 80 H300", "M0 120 H80 L130 170 H240 L280 210 H300", "M40 0 V60 L90 110 V300"];
const nodes = [
  [160, 80],
  [90, 110],
  [240, 170],
];

/** Circuit traces with a pulse of light travelling along each one. */
function Circuit({ className, color }: { className: string; color: string }) {
  const c = `var(${color})`;
  return (
    <svg viewBox="0 0 300 300" className={`absolute h-24 w-24 md:h-80 md:w-80 ${className}`} fill="none">
      {paths.map((d, i) => (
        <g key={d} stroke={c}>
          <path d={d} strokeOpacity="0.2" strokeWidth="1.5" />
          <path d={d} strokeWidth="2.5" strokeLinecap="round" className="anim-dash" style={{ animationDelay: `${-i * 1.6}s` }} />
        </g>
      ))}
      {nodes.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="4" fill={c} className="anim-pulse-dot" style={{ animationDelay: `${-i * 0.8}s` }} />
      ))}
    </svg>
  );
}

/** Dashed ring with a satellite, echoing the swoosh in the logo. */
function Orbit() {
  return (
    <div className="anim-spin-slow absolute -right-32 -bottom-32 h-72 w-72 rounded-full border border-dashed border-brand-purple/35 md:-right-48 md:-bottom-48 md:h-[30rem] md:w-[30rem]">
      <span className="absolute top-1/2 -left-1.5 h-3 w-3 rounded-full bg-brand-purple" />
      <span className="absolute -top-1 left-1/2 h-2 w-2 rounded-full bg-brand-red" />
    </div>
  );
}

export function SectionBg({ variant }: { variant: Variant | Variant[] }) {
  const has = (k: Variant) => (Array.isArray(variant) ? variant.includes(k) : variant === k);
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden" aria-hidden>
      {has("grid") && <div className="bg-grid absolute inset-0" />}
      {has("glow") && (
        <div
          className="anim-glow absolute -top-1/4 -right-1/4 aspect-square w-[40rem] rounded-full md:-right-40 md:w-[52rem]"
          style={{ background: "radial-gradient(circle, color-mix(in srgb, var(--brand-purple) 16%, transparent), transparent 68%)" }}
        />
      )}
      {has("circuit") && (
        <>
          <Circuit className="top-0 right-0 -scale-x-100" color="--brand-purple" />
          <Circuit className="bottom-0 left-0 -scale-y-100" color="--brand-red" />
        </>
      )}
      {has("orbit") && <Orbit />}
    </div>
  );
}
